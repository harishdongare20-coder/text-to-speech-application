# API Documentation

## Base URL

**Deployed backend (Google Cloud Run):**

- **Backend base URL (for API requests):** `https://text-to-speech-backend-142673402785.asia-south1.run.app`
- **Click to verify the backend is running:** [Backend health check](https://text-to-speech-backend-142673402785.asia-south1.run.app/api/health)

The base URL by itself is not a webpage and returns `404 Not Found` because the API does not define a root (`/`) route. Use the health-check link above in a browser, or append an API endpoint when making requests.

**Local development (when running Flask locally):**

`http://127.0.0.1:5000`

Use the deployed base URL when testing the live application. Append the endpoint path shown in each section below.

All request and response bodies use JSON unless otherwise noted.

---

## 1. Health Check

**Method:** `GET`

**Endpoint:** `/api/health`

Checks whether the Flask API is running.

### Example request

```http
GET https://text-to-speech-backend-142673402785.asia-south1.run.app/api/health
```

### Successful response — `200 OK`

```json
{
  "success": true,
  "message": "Text-to-Speech API is running"
}
```

---

## 2. Get Available Voices

**Method:** `GET`

**Endpoint:** `/api/voices`

Returns the available Google Cloud Text-to-Speech voices. The results can optionally be filtered by language.

### Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `language` | string | No | Language code used to filter voices, for example `en-US`, `hi-IN`, or `mr-IN`. If omitted, voices across languages are returned. |

### Example request

```http
GET https://text-to-speech-backend-142673402785.asia-south1.run.app/api/voices?language=en-US
```

### Successful response — `200 OK`

The voice list is dynamic. The following is an illustrative response:

```json
{
  "success": true,
  "voices": [
    {
      "name": "en-US-Wavenet-J",
      "language_codes": ["en-US"],
      "gender": "MALE",
      "sample_rate": 24000
    }
  ]
}
```

### Error responses

| Status | Condition |
|---|---|
| `503 Service Unavailable` | Google Cloud Text-to-Speech could not be reached while fetching voices. |
| `500 Internal Server Error` | An unexpected server error occurred. |

---

## 3. Generate Speech

**Method:** `POST`

**Endpoint:** `/api/tts`

Converts the submitted text into an MP3 audio file.

### Request headers

```http
Content-Type: application/json
```

### Request body

| Field | Type | Required | Description |
|---|---|---|---|
| `text` | string | Yes | Text to convert. Maximum 5,000 bytes when encoded as UTF-8. |
| `language` | string | No | Language code. Defaults to `en-US`. |
| `voice` | string | Yes | Voice name available for the selected language. |

### Example request

```http
POST https://text-to-speech-backend-142673402785.asia-south1.run.app/api/tts
Content-Type: application/json
```

```json
{
  "text": "Hello! Welcome to the Text-to-Speech application.",
  "language": "en-US",
  "voice": "en-US-Wavenet-J"
}
```

### Successful response — `200 OK`

```json
{
  "success": true,
  "audio_url": "/audio/generated-file-uuid.mp3"
}
```

The returned `audio_url` is a relative path. To retrieve the audio, append it to the backend base URL.

For example:

```text
https://text-to-speech-backend-142673402785.asia-south1.run.app/audio/generated-file-uuid.mp3
```

### Validation and error responses

| Status | Condition |
|---|---|
| `400 Bad Request` | Content-Type is not `application/json`. |
| `400 Bad Request` | Request contains invalid JSON or is not a JSON object. |
| `400 Bad Request` | Text is not a string or is empty. |
| `400 Bad Request` | Language is invalid or empty. |
| `400 Bad Request` | Voice is missing or invalid. |
| `400 Bad Request` | Text exceeds the 5,000-byte UTF-8 limit. |
| `400 Bad Request` | No voices are available for the requested language. |
| `400 Bad Request` | Selected voice is not available for the selected language. |
| `503 Service Unavailable` | Google Cloud Text-to-Speech API call failed. |
| `500 Internal Server Error` | An unexpected backend error occurred. |

Example validation error:

```json
{
  "success": false,
  "error": "Text exceeds the 5000-byte limit"
}
```

---

## 4. Retrieve Generated Audio

**Method:** `GET`

**Endpoint:** `/audio/{filename}`

Returns the generated MP3 file.

### Example request

```http
GET https://text-to-speech-backend-142673402785.asia-south1.run.app/audio/generated-file-uuid.mp3
```

Use the exact filename from the `audio_url` returned by the Generate Speech endpoint.

### Successful response

- **Status:** `200 OK`
- **Content-Type:** `audio/mpeg`
- **Response body:** MP3 audio data

---

## Testing with Postman

1. Open Postman and import the `Text To Speech.postman_collection.json` file from this repository.
2. For live testing, use the deployed backend base URL shown at the beginning of this document.
3. Run the Health Check request.
4. Run Get Available Voices with a language query parameter such as `en-US`.
5. Run Generate Speech with a valid text, language code, and voice name.
6. Copy the returned `audio_url` and use the Retrieve Generated Audio endpoint to access the MP3.

For local testing, use `http://127.0.0.1:5000` as the base URL only when the Flask backend is running locally.

---

## Implementation Notes

- The backend validates the selected voice against the voices returned for the requested language.
- The text limit is measured in UTF-8 bytes, not characters.
- The frontend currently limits input to 500 characters; the backend independently enforces a 5,000-byte limit.
- Generated audio files are written to the backend's `generated_audio` directory.
- The API uses Google Cloud Application Default Credentials. Credentials are configured for the deployed backend and must not be committed to the repository.
- The backend is an API service. Its root URL (`/`) does not provide a homepage; use `/api/health` to check service status.
