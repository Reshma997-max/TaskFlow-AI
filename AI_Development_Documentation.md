# TaskFlow AI -- AI Development Documentation

## 1. Project Overview

TaskFlow AI is a task management and productivity application that
includes an AI assistant. The AI assistant helps users with task
planning, productivity guidance, and questions related to their work.

## 2. AI Integration Objective

The objective of the AI integration is to provide users with an
assistant that can respond to natural-language questions and use a
summary of the user's current tasks as context.

## 3. Technologies Used

-   Google Gemini API
-   `@google/genai` JavaScript SDK
-   Node.js
-   Express.js
-   JavaScript Fetch API
-   dotenv for environment configuration

## 4. System Architecture

The AI request follows this flow:

1.  The user enters a question in the TaskFlow AI frontend.
2.  Frontend JavaScript prepares a prompt and includes a summary of
    current tasks.
3.  The frontend sends the prompt to the backend endpoint
    `POST /api/chat`.
4.  The Express backend validates the incoming message.
5.  The backend reads `GEMINI_API_KEY` from the environment.
6.  The backend sends the prompt to the Gemini model.
7.  The backend returns the generated text to the frontend.
8.  The frontend displays the response to the user.

## 5. Prompt Design

The prompt identifies the assistant as TaskFlow AI and asks it to help
users manage tasks, improve productivity, plan work, and answer general
questions. It includes the current task summary and the user's question
so the response can take the task context into account.

## 6. Backend API Design

### Endpoint

`POST /api/chat`

### Input

A JSON object containing a `message` string.

### Validation and error handling

-   Rejects missing, non-string, or empty messages.
-   Rejects messages that exceed the configured length limit.
-   Checks whether the Gemini API key is configured.
-   Handles AI service errors and returns a user-friendly error
    response.

### Health endpoint

`GET /api/health` provides a simple check that the backend is running.

## 7. API Key Security

The Gemini API key is stored in a local `.env` file and accessed by the
backend through `process.env.GEMINI_API_KEY`. The key should never be
placed in frontend JavaScript or committed to a public GitHub
repository.

The project `.gitignore` should include:

``` gitignore
node_modules/
.env
```

## 8. AI Testing

The AI Assistant was manually tested by submitting a question through
the application. The backend returned an AI-generated response, and the
response was displayed in the application.

The backend health endpoint was also checked separately. Refer to
`TaskFlow_AI_Testing_Report.md` for the overall manual testing results.

## 9. Limitations

-   AI responses depend on the availability and behavior of the external
    Gemini service.
-   AI output may not always be complete or accurate and should be
    reviewed by the user.
-   The integration does not replace a full user authentication or
    authorization system.
-   The current documentation records manual checks; it does not claim
    automated AI test coverage.

## 10. Future Enhancements

-   Add stronger request-rate controls and monitoring.
-   Improve prompt design and response validation.
-   Add automated tests for API success and error cases.
-   Add conversation history if required by future project scope.

## 11. Conclusion

The Gemini API integration enables TaskFlow AI to provide
natural-language productivity assistance. The frontend communicates with
the Express backend, while the backend securely accesses the API key and
handles requests to the Gemini service.
