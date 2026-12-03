# CricPulse – Fix Pack

This archive is based on the supplied CricPulse project source. Changes in this pack:

- Centralized frontend API URL and pointed the fallback at the Railway backend URL previously used by this project.
- Added a 20-second Axios timeout so login/register do not remain pending indefinitely.
- Removed stale Render API URL references from Player and Player Profile image URL handling.
- Improved login/register network error messages and disabled the login button while a request is in progress.
- Public registration is forced to VIEWER by the backend, regardless of any role supplied by the browser.
- Normalized email casing and whitespace during registration and login.
- Centralized CORS handling and explicitly permitted preflight OPTIONS requests.
- Disabled SQL statement logging by default in production.
- Added `.env.example`, local frontend `.env.development`, and `SETUP_GUIDE_MR.md`.

Important: This is a source-level repair pack, not a claim that the deployed Railway database/service has been verified. This environment could not download npm dependencies or run Maven, and network DNS access was unavailable. Run the verification commands in SETUP_GUIDE_MR.md / the instructions provided in chat after extracting the ZIP.
