# Text-to-Speech Application

A web-based Text-to-Speech application that converts written text into natural-sounding speech using the Google Cloud Text-to-Speech API.

Users can enter text, select a language and voice, generate speech, listen to the audio, and download the generated MP3 file.

## Live Application

- **Frontend application:** [Open Text-to-Speech Application](https://text-to-speech-application-8cb5.onrender.com)
- **Backend API base URL:** `https://text-to-speech-backend-142673402785.asia-south1.run.app`
- **Backend health check:** [Check API status](https://text-to-speech-backend-142673402785.asia-south1.run.app/api/health)

Note: The backend base URL is an API service, not a web page. Opening the base URL by itself may return a 404 response because the application does not define a homepage route. Use the health-check link above to verify that the backend is running.

## Features

- Convert text into speech.
- Support for English, Hindi, and Marathi.
- Dynamic voice selection based on the selected language.
- Display character and word counts.
- Frontend text input limit of 500 characters.
- Backend text validation with a maximum limit of 5000 UTF-8 bytes.
- Play generated audio.
- Download generated speech in MP3 format.
- Clear entered text.
- Handle invalid input and API errors.

## Technology Stack

| Component | Technology |
|---|---|
| Frontend | React.js |
| Build Tool | Vite |
| Styling | Tailwind CSS |
| Backend | Python, Flask |
| Text-to-Speech Service | Google Cloud Text-to-Speech API |
| Backend Deployment | Google Cloud Run |
| Frontend Deployment | Render |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Application Architecture

The application follows a frontend-backend architecture.

1. The user enters text and selects a language and voice in the React frontend.
2. The frontend sends an HTTP request to the deployed Flask backend.
3. The backend validates the input.
4. The backend communicates with the Google Cloud Text-to-Speech API using its configured Google Cloud runtime identity.
5. Google Cloud generates the speech audio.
6. The backend returns an audio URL.
7. The frontend plays the generated audio and provides an MP3 download option.

### Deployment Architecture

- The React frontend is deployed on Render.
- The Flask REST API is deployed on Google Cloud Run.
- The backend calls Google Cloud Text-to-Speech.
- The frontend communicates with the backend using the configured `VITE_API_BASE_URL` environment variable.
- The backend uses the `FRONTEND_ORIGIN` environment variable to configure CORS.

## Project Structure

```text
text-to-speech-application/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── Procfile
│   ├── routes/
│   │   └── tts_routes.py
│   ├── services/
│   │   └── tts_service.py
│   └── generated_audio/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── Text To Speech.postman_collection.json
├── Text_to_Speech_Project_Presentation.pptx
├── API_DOCUMENTATION.md
├── README.md
└── .gitignore
```

The `generated_audio` directory is created by the backend when audio files are generated. Generated audio files and temporary test files should not be committed to GitHub.

## Prerequisites

For local development, install:

- Python
- Node.js and npm
- Google Cloud SDK
- Git

A Google Cloud project with the Cloud Text-to-Speech API enabled and appropriate permissions is required to run the backend locally.

## Installation and Local Development

The deployed application does not require a local Flask backend to be running. The following instructions are for developers who want to run both services locally.

### 1. Clone the Repository

```bash
git clone https://github.com/harishdongare20-coder/text-to-speech-application.git
cd text-to-speech-application
```

### 2. Backend Setup

Create a Python virtual environment:

```bash
python -m venv venv
```

Activate it on Windows Command Prompt:

```bat
venv\\Scripts\\activate.bat
```

Install the required dependencies:

```bash
pip install -r backend/requirements.txt
```

### 3. Google Cloud Authentication

Configure your Google Cloud project and authenticate using Application Default Credentials:

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud auth application-default login
gcloud auth application-default set-quota-project YOUR_PROJECT_ID
```

Replace `YOUR_PROJECT_ID` with your Google Cloud project ID and ensure that the Cloud Text-to-Speech API is enabled.

### 4. Run the Backend Locally

From the project root directory:

```bash
python backend/app.py
```

The Flask backend runs at:

`http://127.0.0.1:5000`

### 5. Configure and Run the Frontend

Create a `frontend/.env` file for local development:

```env
VITE_API_BASE_URL=http://127.0.0.1:5000
```

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at:

`http://localhost:5173`

To use the deployed backend while running the frontend locally, set `VITE_API_BASE_URL` to:

`https://text-to-speech-backend-142673402785.asia-south1.run.app`

Restart the Vite development server after changing environment variables.

## API Documentation

The deployed backend base URL is:

`https://text-to-speech-backend-142673402785.asia-south1.run.app`

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/voices` | Retrieve available voices |
| POST | `/api/tts` | Generate speech |
| GET | `/audio/{filename}` | Retrieve generated audio |

For detailed API information, request parameters, example responses, validation rules, and error handling, refer to [API_DOCUMENTATION.md](API_DOCUMENTATION.md).

## Input Validation and Error Handling

The backend validates incoming requests before generating speech.

Examples include:

- Empty text input.
- Text exceeding the 5000-byte backend limit.
- Invalid JSON request.
- Missing or invalid input fields.
- Unsupported language.
- Voice not available for the selected language.
- Incorrect Content-Type.
- Google Cloud API errors.
- Unexpected backend errors.

Appropriate HTTP status codes are returned for invalid requests and server-side failures.

## API Testing with Postman

The Postman collection file included in the repository is:

`Text To Speech.postman_collection.json`

Import this file into Postman to work with the API requests. For testing the deployed service, use the deployed backend base URL above instead of a local `127.0.0.1:5000` URL. Refer to [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for endpoint details and request examples.

## Screenshots

Add the final application screenshots to the repository in a `Screenshots/` directory. Recommended screenshots include:

- Main application interface.
- Language and voice selection.
- Successfully generated speech with the audio player.
- MP3 download result.

## Project Presentation

The project presentation is available as:

`Text_to_Speech_Project_Presentation.pptx`

## Security Notes

- Google Cloud authentication is handled by the backend.
- Google Cloud credentials must not be exposed in frontend code.
- Environment files and credential files must not be committed to GitHub.
- Generated audio files and temporary test files should be excluded from version control.
- The frontend API base URL is configured through a Vite environment variable.

## Future Improvements

- Add more language and voice options.
- Improve audio format support.
- Improve application performance and user experience.
- Consider persistent object storage for generated audio if long-term audio availability is required.

## Author

**Harish Dongare**

GitHub: https://github.com/harishdongare20-coder
