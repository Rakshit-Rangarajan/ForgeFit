<div align="center">
  <img src="docs/media/forgefit.svg" width="136" alt="ForgeFit black and red wordmark">
  <h1>ForgeFit</h1>
  <p><em>Log workouts, water, and progress.</em></p>
  <p><a href="https://github.com/Rakshit-Rangarajan/ForgeFit/releases/tag/v0.1.0-guest.1"><strong>Get the mobile guest demo</strong></a> · <a href="#try-the-guest-demo">Watch the walkthrough</a> · <a href="#full-application">Full app</a></p>
</div>

## Try the guest demo

Extract `forgefit-guest-demo.zip` and open `index.html`. Complete the fictional workout checklist and log or undo a glass of water. In browsers that allow local-file storage, reload to see the same values. **Reset demo** clears the sample. The demo does not require a login, API, or personal health information.

<p align="center"><img src="docs/media/guest-demo.gif" width="320" alt="Mobile ForgeFit guest workout checklist and water log"></p>

[Phone screenshot](docs/media/phone.png)

To try the source landing page, run `python -m http.server 8080 --bind 127.0.0.1 --directory public` from the repository root. Open `http://127.0.0.1:8080/` and choose **Try guest demo**.

## Full application

The full web app in `public/app/` uses an Express API and PostgreSQL for accounts, activity logs, and reminders. It contains Samsung Health import and a watch layout, plus optional Puter-powered coaching. The guest demo above verifies the checklist and water log. Full account, imported data, and native-device flows need their own verification.

For self-hosting, configure `DB_PASSWORD`, `JWT_SECRET`, and `FRONTEND_URL` for [Docker Compose](docker-compose.yml), and set `API_URL` when building the static frontend. [Deployment guide](public/app/deployment-guide.html) · [Watch setup](docs/watch-setup.md)

```mermaid
flowchart LR
    Demo[Guest demo] --> Browser[Browser-only demo state]
    Web[Signed-in app] --> API[Express API]
    API --> Database[PostgreSQL]
    Web --> Puter[Optional Puter integration]
```

<div align="center"><hr><p>ForgeFit · Built by <a href="https://rakshitr.co.in">Rakshit Rangarajan</a></p></div>
