# Madhushan & Diluka Wedding Invitation

- Invitation details (names, date, venue, timeline, contacts, photos): `src/config.ts`
- Guest link generator: `/admin`

## Run

```sh
npm install
npm run dev
```

## Connect Google Sheets (RSVP + Wishes)

1. Open the spreadsheet, then Extensions > Apps Script.
2. Replace everything in the editor with `google-apps-script/code.gs` and save.
3. Choose the `setup` function, press Run and allow access. The `RSVP` and `Wishes` sheets appear with headers.
4. Deploy > New deployment > Web app. Execute as: **Me**. Who has access: **Anyone**.
5. Copy the URL ending in `/exec` into `GOOGLE_SCRIPT_URL` in `src/config.ts`, then commit and push.

After changing the script later, use Deploy > Manage deployments > Edit > New version to keep the same URL.
