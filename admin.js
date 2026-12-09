"use strict";

(function () {
  const config = window.PORTFOLIO_SUPABASE_CONFIG || {};
  const loginPanel = document.getElementById("adminLoginPanel");
  const dashboard = document.getElementById("adminDashboard");
  const loginForm = document.getElementById("adminLoginForm");
  const loginMessage = document.getElementById("loginMessage");
  const loginButton = document.getElementById("loginButton");
  const projectForm = document.getElementById("projectForm");
  const projectMessage = document.getElementById("projectMessage");
  const projectsMessage = document.getElementById("projectsMessage");
  const list = document.getElementById("adminProjectList");
  const visitorCount = document.getElementById("visitorCount");
  const imageInput = document.getElementById("projectImages");
  const imageHint = document.getElementById("imageSelectionHint");

  const configured = window.supabase && config.url && config.anonKey &&
    !config.url.includes("YOUR-PROJECT") && !config.anonKey.includes("YOUR_SUPABASE");
  const client = configured ? window.supabase.createClient(config.url, config.anonKey) : null;

  function setMessage(element, message, type) {
    element.textContent = message || "";
    element.classList.toggle("is-error", type === "error");
    element.classList.toggle("is-success", type === "success");
  }

  function showDashboard(show) {
    loginPanel.hidden = show;
    dashboard.hidden = !show;
    if (show) refreshDashboard();
  }

  async function isAdmin() {
    if (!client) return false;
    const { data, error } = await client.rpc("is_portfolio_admin");
    return !error && data === true;
  }

  function safeProjectLink(value) {
    if (!value) return "";
    try {
      const parsed = new URL(value);
      return ["http:", "https:"].includes(parsed.protocol) ? parsed.href : "";
    } catch (error) {
      return "";
    }
  }

  async function loadProjects() {
    setMessage(projectsMessage, "Loading projects…");
    list.replaceChildren();
    const { data, error } = await client.from("portfolio_projects")
      .select("id,title,images,image_paths,project_url,about_project,created_at")
      .order("created_at", { ascending: false });
    if (error) {
      setMessage(projectsMessage, "Could not load projects. Check the Supabase setup and connection.", "error");
      return;
    }
    if (!data.length) {
      setMessage(projectsMessage, "No admin-added projects yet.");
      return;
    }
    setMessage(projectsMessage, "");
    data.forEach((project) => {
      const row = document.createElement("article");
      row.className = "admin-project-row";
      const image = document.createElement("img");
      image.src = project.images[0] || "";
      image.alt = project.title + " preview";
      const content = document.createElement("div");
      const title = document.createElement("h3");
      title.textContent = project.title;
      const about = document.createElement("p");
      about.textContent = project.about_project;
      content.append(title, about);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "btn btn--ghost btn--sm";
      remove.innerHTML = '<i class="fa-regular fa-trash-can" aria-hidden="true"></i> Delete';
      remove.addEventListener("click", () => deleteProject(project, remove));
      row.append(image, content, remove);
      list.appendChild(row);
    });
  }

  async function loadVisitorCount() {
    visitorCount.textContent = "…";
    const { data, error } = await client.rpc("get_portfolio_visitor_count");
    visitorCount.textContent = error ? "—" : new Intl.NumberFormat().format(Number(data));
  }

  async function refreshDashboard() {
    await Promise.all([loadProjects(), loadVisitorCount()]);
  }

  async function deleteProject(project, button) {
    if (!window.confirm("Delete “" + project.title + "” from the website?")) return;
    button.disabled = true;
    const { error } = await client.from("portfolio_projects").delete().eq("id", project.id);
    if (error) {
      setMessage(projectsMessage, "Could not delete this project.", "error");
      button.disabled = false;
      return;
    }
    if (project.image_paths && project.image_paths.length) {
      await client.storage.from("portfolio-project-images").remove(project.image_paths);
    }
    setMessage(projectsMessage, "Project deleted.", "success");
    await loadProjects();
  }

  if (!client) {
    setMessage(loginMessage, "Add your Supabase project URL and publishable key to supabase-config.js first.", "error");
    loginButton.disabled = true;
  }

  loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!client) return;
    setMessage(loginMessage, "Signing in…");
    loginButton.disabled = true;
    const username = document.getElementById("adminUsername").value.trim();
    const password = document.getElementById("adminPassword").value;
    const lookup = await client.rpc("get_portfolio_admin_email", { p_username: username });
    if (lookup.error || !lookup.data) {
      setMessage(loginMessage, "Username or password is incorrect.", "error");
      loginButton.disabled = false;
      return;
    }
    const signIn = await client.auth.signInWithPassword({ email: lookup.data, password });
    if (signIn.error || !(await isAdmin())) {
      await client.auth.signOut();
      setMessage(loginMessage, "Username or password is incorrect.", "error");
      loginButton.disabled = false;
      return;
    }
    loginForm.reset();
    setMessage(loginMessage, "");
    loginButton.disabled = false;
    showDashboard(true);
  });

  imageInput.addEventListener("change", () => {
    const files = Array.from(imageInput.files || []);
    imageHint.textContent = files.length ? files.map((file) => file.name).join(", ") : "JPEG, PNG, WebP or GIF";
    setMessage(projectMessage, files.length > 8 ? "Choose no more than 8 images." : "", files.length > 8 ? "error" : "");
  });

  projectForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!client) return;
    const title = document.getElementById("projectName").value.trim();
    const about = document.getElementById("projectAbout").value.trim();
    const rawLink = document.getElementById("projectLink").value.trim();
    const link = safeProjectLink(rawLink);
    const files = Array.from(imageInput.files || []);
    const button = document.getElementById("addProjectButton");

    if (!title || !about || !files.length || files.length > 8 || (rawLink && !link)) {
      setMessage(projectMessage, "Add a name, at least one valid image, an optional http(s) link, and the project description.", "error");
      return;
    }
    if (files.some((file) => !["image/jpeg", "image/png", "image/webp", "image/gif"].includes(file.type) || file.size > 10485760)) {
      setMessage(projectMessage, "Images must be JPEG, PNG, WebP or GIF files up to 10 MB each.", "error");
      return;
    }

    button.disabled = true;
    setMessage(projectMessage, "Uploading images…");
    const uploadedPaths = [];
    const publicImages = [];
    try {
      for (const file of files) {
        const extension = file.name.split(".").pop().toLowerCase().replace(/[^a-z0-9]/g, "");
        const path = crypto.randomUUID() + (extension ? "." + extension : "");
        const upload = await client.storage.from("portfolio-project-images")
          .upload(path, file, { contentType: file.type, upsert: false });
        if (upload.error) throw upload.error;
        uploadedPaths.push(path);
        publicImages.push(client.storage.from("portfolio-project-images").getPublicUrl(path).data.publicUrl);
      }

      setMessage(projectMessage, "Publishing project…");
      const { error } = await client.from("portfolio_projects").insert({
        title,
        images: publicImages,
        image_paths: uploadedPaths,
        project_url: link || null,
        about_project: about
      });
      if (error) throw error;

      projectForm.reset();
      imageHint.textContent = "JPEG, PNG, WebP or GIF";
      setMessage(projectMessage, "Project published on the website.", "success");
      await loadProjects();
    } catch (error) {
      if (uploadedPaths.length) await client.storage.from("portfolio-project-images").remove(uploadedPaths);
      setMessage(projectMessage, "Project could not be saved. Check the Supabase setup and try again.", "error");
    } finally {
      button.disabled = false;
    }
  });

  document.getElementById("logoutButton").addEventListener("click", async () => {
    await client.auth.signOut();
    showDashboard(false);
  });
  document.getElementById("refreshButton").addEventListener("click", refreshDashboard);

  if (client) {
    client.auth.getSession().then(async ({ data }) => {
      if (data.session && await isAdmin()) showDashboard(true);
      else if (data.session) await client.auth.signOut();
    });
  }
})();

// Disable right click
document.addEventListener("contextmenu", function(e){
    e.preventDefault();
});

// Disable developer shortcuts
document.addEventListener("keydown", function(e){

    // F12
    if(e.key === "F12"){
        e.preventDefault();
    }

    // Ctrl + Shift + I (Inspect)
    if(e.ctrlKey && e.shiftKey && e.key === "I"){
        e.preventDefault();
    }

    // Ctrl + Shift + J (Console)
    if(e.ctrlKey && e.shiftKey && e.key === "J"){
        e.preventDefault();
    }

    // Ctrl + U (View Source)
    if(e.ctrlKey && e.key === "u"){
        e.preventDefault();
    }

});
