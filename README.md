# TaskFlow AI

TaskFlow AI is a task management and productivity web application with
an AI assistant powered by the Google Gemini API.

## Features

-   Dashboard with task summaries
-   Add, edit, complete, delete, search, and filter tasks
-   Analytics dashboard with charts and task statistics
-   Profile information management
-   Application settings
-   AI assistant for productivity and task-planning help
-   Express.js backend API
-   Backend health-check endpoint

## Technology Stack

-   Frontend: HTML, CSS, JavaScript
-   Backend: Node.js, Express.js
-   AI: Google Gemini API (`@google/genai`)
-   Configuration: dotenv
-   Charts: Chart.js

## Project Structure

``` text
Task Flow ai/
├── index.html
├── style.css
├── script.js
├── server.js
├── package.json
├── package-lock.json
├── .gitignore
└── .env                 # Keep private; do not upload
```

`node_modules/` is created by npm and should not be uploaded to GitHub.

## Setup and Run

1.  Install Node.js.

2.  Open a terminal in the project folder.

3.  Install dependencies:

    ``` bash
    npm install
    ```

4.  Create a `.env` file in the project root and add your Gemini API
    key:

    ``` env
    GEMINI_API_KEY=your_api_key_here
    ```

5.  Start the server:

    ``` bash
    node server.js
    ```

6.  Open `http://localhost:3000` in your browser.

Do not share your real API key or commit the `.env` file.

## Backend API

### `GET /api/health`

Checks whether the backend is running. A successful response contains a
success status and a backend-running message.

### `POST /api/chat`

Accepts a JSON request containing a `message` string and returns an
AI-generated `reply`. The Gemini API key is read by the backend from the
environment configuration.

Example request body:

``` json
{
  "message": "Help me plan my day"
}
```

## Testing

Manual functional checks were completed for the Dashboard, Task
Management, Analytics, Profile, Settings, AI Assistant, and Backend
Health API. Refer to `TaskFlow_AI_Testing_Report.md` for the test cases
and results.

## Security Notes

-   Keep `.env` private.
-   Do not upload API keys, passwords, or other secrets to GitHub.
-   `.gitignore` should exclude `.env` and `node_modules/`.
-   The profile password-change screen is a demonstration feature and is
    not connected to a complete authentication system.

## Project Links

-   Live Project URL: \[Add deployment URL\]
-   GitHub Repository: \[Add repository URL\]
-   Figma UI/UX Design: \[Add Figma URL\]

## Limitations and Future Improvements

-   Deploy the application to a hosting platform.
-   Add a complete authentication system if required.
-   Expand automated testing.
-   Improve error handling and production monitoring.
