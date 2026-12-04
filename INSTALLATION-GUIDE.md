# FocusBand + Quiz Assistant — Clean Installation Guide (Windows)

## What is included
- FocusBand: original Session and Dashboard application, with Quiz Assistant and Performance Report navigation added.
- Quiz Assistant: separate CBSE quiz creation service on port 5001.
- Google Apps Script: authenticated Google Forms, Sheets, student email and teacher performance-report bridge.

## 1. Extract both ZIP files
Extract `FocusBand-Final.zip` to:
`C:\FocusBand-github`

Extract `QuizAssistant-Final.zip` to:
`C:\FocusBand-QuizAssistant`

Do not extract one project inside the other.

## 2. Configure Quiz Assistant
In `C:\FocusBand-QuizAssistant`, copy `.env.example` to `.env`, then edit `.env`:
- Set `OPENAI_API_KEY` to your own OpenAI API key.
- Keep `OPENAI_MODEL=gpt-4o-mini`.
- Keep `PORT=5001`.
- Set `GOOGLE_APPS_SCRIPT_URL` to the deployed Apps Script Web App URL ending in `/exec`.
- Set `GOOGLE_APPS_SCRIPT_SECRET` to the exact value stored in Apps Script Script Properties under `INTEGRATION_SECRET`.

Do not share or commit `.env`.

## 3. Configure the main FocusBand server
Open a NEW PowerShell window and run:
```powershell
cd C:\FocusBand-github
$env:NODE_ENV = "development"
$env:PORT = "5000"
$env:GOOGLE_APPS_SCRIPT_URL = "YOUR_DEPLOYED_WEB_APP_URL"
$env:GOOGLE_APPS_SCRIPT_SECRET = "YOUR_INTEGRATION_SECRET"
npx tsx server/index-dev.ts
```
Replace the two placeholders locally. Do not paste secrets into chat.
The main server reads these values from its process environment. Keep this terminal open.

## 4. Start Quiz Assistant
Open a SECOND PowerShell window:
```powershell
cd C:\FocusBand-QuizAssistant
npm install
npm run build
npm run dev
```
Keep this terminal open. It serves the Quiz Assistant UI/API at `http://localhost:5001`.

## 5. Open FocusBand
Open `http://localhost:5000`.
Navigation includes:
- Session
- Dashboard
- Quiz Assistant
- Performance Report

Quiz Assistant is embedded from port 5001. Performance Report retrieves data from Google Apps Script and the linked Google Sheets.

## 6. Test in this order
1. Open `http://localhost:5001/api/health`; expect `ok`, `aiConfigured`, and `googleConfigured` to be true.
2. In FocusBand, open Quiz Assistant and generate a small test quiz based only on taught topics.
3. Review and explicitly approve it.
4. Enter one test student's email and create the Google Form.
5. Confirm the student email arrives and open the form.
6. Submit a test response with name, class and roll number.
7. Open Performance Report and click Refresh.
8. Confirm the submission, score and question-wise details appear. Try Email report.

## Troubleshooting
- If port 5000 or 5001 is already in use, stop the corresponding old terminal with Ctrl+C before restarting. Do not kill processes until you confirm which project owns the port.
- If `googleConfigured` is false, confirm `GOOGLE_APPS_SCRIPT_URL` is set in the Quiz Assistant `.env`, restart its server, and recheck `/api/health`.
- If the Performance Report says Apps Script is not configured, ensure the main FocusBand server was started with both Google environment variables in Step 3.
- The main FocusBand session store is in-memory in this prototype. Quiz reports are stored separately in Google Sheets/Apps Script.
- Google Apps Script must be redeployed as a new version after updating `Code.gs`; Script Property name must be `INTEGRATION_SECRET`.
- This is a local prototype, not a production-hardened multi-user deployment. Google Forms identity fields are self-reported and duplicate submissions are not prevented.

## Security
Never include `.env`, API keys, deployment secrets, or real student personal data in shared ZIPs. Keep credentials in local environment files only.
