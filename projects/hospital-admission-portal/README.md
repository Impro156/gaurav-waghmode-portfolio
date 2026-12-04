# Hospital Patient Admission Portal

A simple, free, plain HTML/CSS/JS website for patient pre-registration (checkup, emergency, accident, pregnancy). No build step, no installs. **College demo: use dummy data only.**

## Quick start (2 minutes, demo mode)
1. Click **Use this template > Create a new repository** (or Fork).
2. In your new repo: **Settings > Pages > Deploy from a branch > main / (root) > Save**.
3. Open `https://<your-username>.github.io/<repo-name>/`.

In demo mode data stays in the visitor's browser only.

## Go live with a real database (about 5 minutes, free)
1. Create a project at [supabase.com](https://supabase.com).
2. **SQL Editor:** paste everything from `database/setup.sql` and click Run.
3. **Authentication > Users > Add user:** create a staff email and password.
4. **Project Settings > API:** copy the Project URL and the **anon public** key into `js/config.js`.
5. Commit. Staff sign in at `admin.html`.

**Never** put the `service_role` key anywhere in this repo. Only the anon key is safe in browser code, and only with the security rules from `setup.sql`.

## Files
`index.html` home | `register.html` form | `confirmation.html` | `admin.html` staff list | `css/style.css` | `js/app.js` | `js/config.js` | `database/setup.sql`

## Notes
Not a real medical system and not secured for real patient data. In an emergency call 108 or 112.
