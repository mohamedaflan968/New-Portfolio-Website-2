# Supabase setup

1. Create a Supabase project.
2. In **Authentication → Users**, add the admin user with an email and a strong password. The sign-in page asks for the username set in `supabase-setup.sql` and that password.
3. In `supabase-setup.sql`, change `admin@example.com` to the Auth user's email and change `admin` if you want a different username. Run the whole file in **SQL Editor**.
4. In `supabase-config.js`, replace the project URL and publishable (or legacy anon) key from **Project Settings → API**. Never use a `service_role` or secret key in the browser.
5. Publish the site. Open `/admin.html`, sign in, and add projects. The public Projects section loads them from Supabase; the admin panel shows unique browser sessions recorded since setup.

The password is managed by Supabase Auth and is intentionally not written into SQL as plain text. The SQL file links the chosen username to the Auth account and enforces admin-only project and image changes with row-level security. Visitor counts are one per browser tab session and can be cleared by clearing that tab's session storage.

If you ran the SQL before creating the Auth user, create the user, update `admin_email` and `admin_username` in the SQL file if needed, then run the same file again. The database setup can complete before the Auth user exists; admin login becomes available once the mapping is added.
