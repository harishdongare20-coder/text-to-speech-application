# Text-to-Speech Application

A web-based Text-to-Speech application that converts written text into natural-sounding speech using Google Cloud Text-to-Speech API.

Users can enter text, select a language and voice, generate speech, listen to the audio, and download the generated MP3 file.

## Features

- Convert text into speech.
- Support for English, Hindi, and Marathi.
- Dynamic voice selection based on the selected language.
- Display character and word counts.
- Frontend text limit of 500 characters.
- Backend text validation with a maximum limit of 5000 bytes.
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
| API Testing | Postman |
| Version Control | Git and GitHub |

## Application Architecture

The application follows a frontend-backend architecture.

1. The user enters text and selects a language and voice in the React frontend.
2. The frontend sends a request to the Flask backend.
3. The backend validates the input.
4. The backend communicates with Google Cloud Text-to-Speech API.
5. Google Cloud generates the speech audio.
6. The backend saves the generated audio as an MP3 file.
7. The frontend receives the audio URL and provides playback and download options.

## Project Structure

```text
text-to-speech/
│
├── backend/
│   ├── app.py
│   ├── requirements.txt
│   ├── routes/
│   │   └── tts_routes.py
│   ├── services/
│   │   └── tts_service.py
│   └── generated_audio/
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── Text To Speech.postman_collection.json
├── .gitignore
└── README.md
```

The `generated_audio` folder is created by the backend when audio files are generated.

## Prerequisites

Install the following before running the application:

- Python
- Node.js and npm
- Google Cloud SDK
- Git

A Google Cloud project with the Text-to-Speech API enabled is required.

## Installation and Setup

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

```bash
venv\Scripts\activate.bat
```

Install the required dependencies:

```bash
pip install -r backend/requirements.txt
```

### 3. Google Cloud Authentication

Configure the Google Cloud project and authenticate using Application Default Credentials:

```bash
gcloud config set project text-to-speech-internship
gcloud auth application-default login
```

Ensure that the **Cloud Text-to-Speech API** is enabled in the Google Cloud project.

### 4. Run the Backend

From the project root directory:

```bash
python backend/app.py
```

The Flask backend runs at:

`http://127.0.0.1:5000`

### 5. Frontend Setup

Open a separate terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the frontend in your browser at:

`http://localhost:5173`

## API Documentation

The backend provides the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/voices` | Retrieve available voices |
| POST | `/api/tts` | Generate speech from text |
| GET | `/audio/<filename>` | Retrieve generated audio |

### Generate Speech

**Endpoint:** `POST /api/tts`

**Request Body:**

```json
{
  "text": "Hello, welcome to the Text-to-Speech application.",
  "language": "en-US",
  "voice": "en-US-Wavenet-J"
}
```

**Successful Response:**

```json
{
  "success": true,
  "audio_url": "/audio/generated-file.mp3"
}
```

The returned audio URL can be used to play or download the generated MP3 file.

## Input Validation and Error Handling

The backend validates incoming requests before generating speech.

Examples of validation and error handling include:

- Empty text input.
- Text exceeding the 5000-byte backend limit.
- Invalid JSON request.
- Missing or invalid input fields.
- Unsupported language.
- Voice not available for the selected language.
- Incorrect Content-Type.
- Google Cloud API errors.
- Backend connection failures.

Appropriate HTTP status codes are returned for invalid requests and server-side failures.

## API Testing with Postman

A Postman collection is included in the project:

`Text To Speech.postman_collection.json`

It contains requests for:

- Backend health check.
- Available voices.
- Speech generation.
- Retrieving generated audio.

The collection can be imported into Postman to test the backend APIs.

## Security Notes

- Google Cloud authentication is handled by the backend.
- Google Cloud credentials must not be exposed in frontend code.
- Environment files and credential files should not be committed to GitHub.
- Generated audio files and temporary test files are excluded from version control.

## Future Improvements

- Add more language and voice options.
- Improve audio format support.
- Deploy the frontend and backend.
- Improve application performance and user experience.

## Author

**Harish Dongare**

GitHub: https://github.com/harishdongare20-coder
