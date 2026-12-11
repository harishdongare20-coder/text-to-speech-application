# Text-to-Speech Application

A web-based Text-to-Speech application that converts written text into natural-sounding speech using the Google Cloud Text-to-Speech API.

Users can enter text, select a language and voice, generate speech, listen to the audio, and download the generated MP3 file.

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
│   │
│   ├── routes/
│   │   └── tts_routes.py
│   │
│   ├── services/
│   │   └── tts_service.py
│   │
│   └── generated_audio/
│
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   │
│   ├── src/
│   │   ├── assets/
│   │   │   └── hero.png
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   └── eslint.config.js
│
├── Screenshots/
│   ├── 01-main-interface (1).png
│   ├── 02-speech-generated.png.png
│   ├── 03-language-selection.png.png
│   └── 04-voices-options.png.png
│
├── Text To Speech.postman_collection.json
├── Text_to_Speech_Project_Presentation.pptx
├── API_DOCUMENTATION.md
├── README.md
└── .gitignore
```

The `generated_audio` directory is created by the backend when audio files are generated. Generated audio files are not required to be committed to GitHub.

## Prerequisites

Install the following before running the application:

- Python
- Node.js and npm
- Google Cloud SDK
- Git

A Google Cloud project with the Cloud Text-to-Speech API enabled is required.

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

Configure your Google Cloud project and authenticate using Application Default Credentials:

```bash
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
gcloud auth application-default login
gcloud auth application-default set-quota-project YOUR_PROJECT_ID
```

Replace `YOUR_PROJECT_ID` with the project ID of your Google Cloud project.

Ensure that the Cloud Text-to-Speech API is enabled.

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

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend status |
| GET | `/api/voices` | Retrieve available voices |
| POST | `/api/tts` | Generate speech |
| GET | `/audio/{filename}` | Retrieve generated audio |

For detailed API information, request parameters, example responses, validation rules, and error handling, refer to:

**[API_DOCUMENTATION.md](API_DOCUMENTATION.md)**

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

The Postman collection included in the project is:

`Text To Speech.postman_collection.json`

It can be imported into Postman to test the backend APIs.

The collection includes requests for:

- Backend health check.
- Available voices.
- Speech generation.
- Retrieving generated audio.
- Input validation tests.

## Screenshots

Application screenshots are available in the `Screenshots/` directory.

They demonstrate the main interface, speech generation, language selection, and available voice options.

## Project Presentation

The project presentation is available as:

`Text_to_Speech_Project_Presentation.pptx`

## Security Notes

- Google Cloud authentication is handled by the backend.
- Google Cloud credentials must not be exposed in frontend code.
- Environment files and credential files should not be committed to GitHub.
- Generated audio files and temporary test files should be excluded from version control.

## Future Improvements

- Add more language and voice options.
- Improve audio format support.
- Deploy the frontend and backend.
- Improve application performance and user experience.

## Author

**Harish Dongare**

GitHub: https://github.com/harishdongare20-coder
