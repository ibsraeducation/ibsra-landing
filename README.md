# IBSRA — Coming Soon

Single-page landing page with a navy and gold palette, drifting background orbs, a cursor light, and an email signup.

## Run locally

Open `index.html` in a browser, or serve the folder:

```
python -m http.server 8000
```

Then visit http://localhost:8000.

## Files

- `index.html`, `style.css`, `app.js`: the page, styles and signup script
- `config.js`: public Supabase URL and anon key
- `robots.txt`: allows indexing
- `supabase/`, `SETUP.md`: database table and notification function
- `logo.png`: IBSRA logo (transparent background) used in the navbar

## Notes

- The email signup is a front-end placeholder. It shows a thank-you message and does not store or send emails yet. Connect it to a form service before launch.
