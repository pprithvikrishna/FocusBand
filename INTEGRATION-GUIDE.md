# FocusBand Quiz + Performance Report integration

## Apps Script update
1. Open the Apps Script project already created for FocusBand.
2. Replace the entire contents of `Code.gs` with the `Code.gs` in this folder.
3. In **Project Settings → Script properties**, create or update:
   - Property: `INTEGRATION_SECRET`
   - Value: use the same private secret value configured on both local servers.
   If you previously created `FOCUSBAND_API_SECRET`, rename the property to `INTEGRATION_SECRET`. Keep the secret value private.
4. Click **Deploy → Manage deployments → Edit** (pencil) → choose **New version** → **Deploy**. Keep the Web App executing as your Google account. The deployed web app must be reachable by the backend; the shared secret protects requests.
5. Accept the Google Forms, Sheets and email permissions when prompted.

## Configure both local projects
Create a `.env` file separately in `C:\FocusBand-QuizAssistant` and `C:\FocusBand-github`. Do not copy or commit `.env` files.

Quiz Assistant `.env`:
```env
OPENAI_API_KEY=your_openai_api_key
OPENAI_MODEL=gpt-4o-mini
PORT=5001
GOOGLE_APPS_SCRIPT_URL=your_deployed_apps_script_exec_url
GOOGLE_APPS_SCRIPT_SECRET=the_same_secret_value_as_INTEGRATION_SECRET
```

Main FocusBand `.env`:
```env
PORT=5000
GOOGLE_APPS_SCRIPT_URL=your_deployed_apps_script_exec_url
GOOGLE_APPS_SCRIPT_SECRET=the_same_secret_value_as_INTEGRATION_SECRET
```

The OpenAI API key is needed only by Quiz Assistant for real question generation. A ChatGPT subscription does not include API credits. Do not paste API keys or secrets into chat.

## Start the applications (Windows PowerShell)
Terminal 1:
```powershell
cd C:\FocusBand-github
$env:NODE_ENV = "development"
$env:PORT = "5000"
npx tsx server/index-dev.ts
```

Terminal 2:
```powershell
cd C:\FocusBand-QuizAssistant
$env:PORT = "5001"
npm run dev
```

Open `http://localhost:5000`. The Quiz Assistant navigation opens the service on port 5001. The Performance Report page reads submissions through the main server and Apps Script.

## Teacher workflow
1. Generate the quiz from the lesson actually taught.
2. Review the questions and answer keys. Explicitly approve the final version.
3. Enter one student's email address and create the Google Form. Apps Script emails that student the form link.
4. The student completes the form and enters name, class and roll number.
5. Open **Performance Report** in the main FocusBand navigation and refresh to load quiz/submission results. Expand a submission for question-wise answers, correctness and explanations. Use **Email report** to send the consolidated report to the configured teacher email (`p.prithvikrishna@gmail.com`).

## Important prototype limitations
- This is a one-student-at-a-time email flow; it does not provide student accounts or bulk distribution.
- Google Forms does not provide a reliable per-student countdown timer in this integration.
- Student name, class and roll number are self-reported. Google Forms settings here do not enforce one response per student.
- The quiz response data is held in the linked Google Sheet and Apps Script quiz metadata. It does not depend on the main FocusBand in-memory session store.
- Verify the complete flow with a test student submission before a live classroom demo. Google may require the script owner to authorize Forms, Sheets and MailApp.
- Keep the Apps Script URL and secret in backend `.env` files only. Never place them in React code or commit `.env`.
