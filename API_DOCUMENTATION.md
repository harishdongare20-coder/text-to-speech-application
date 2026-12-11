# API Documentation

Base URL (local): `http://127.0.0.1:5000`

All request and response bodies use JSON unless otherwise noted.

## 1. Health Check

**Endpoint:** `GET /api/health`

Checks whether the Flask API is running.

### Successful response — `200 OK`

```json
{
  "success": true,
  "message": "Text-to-Speech API is running"
}
```

## 2. Get Available Voices

**Endpoint:** `GET /api/voices`

Returns voices supported by Google Cloud Text-to-Speech.

### Optional query parameter

| Parameter | Type | Description |
|---|---|---|
| `language` | string | Language code used to filter voices, for example `en-US`. If omitted, the service returns voices across languages. |

### Example request

```http
GET /api/voices?language=en-US
```

### Successful response — `200 OK`

The `voices` array contains the available voice details.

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

The example voice is illustrative; the actual list depends on the voices returned by Google Cloud.

### Error responses

- `503 Service Unavailable` — Google Cloud Text-to-Speech could not be reached.
- `500 Internal Server Error` — An unexpected server error occurred.

## 3. Generate Speech

**Endpoint:** `POST /api/tts`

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
POST /api/tts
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

The returned `audio_url` is a relative path. Combine it with the backend base URL to access the audio file.

### Validation and error responses

| Status | Condition |
|---|---|
| `400 Bad Request` | Request is not JSON or contains invalid JSON. |
| `400 Bad Request` | Text is not a string or is empty. |
| `400 Bad Request` | Language is invalid or unsupported. |
| `400 Bad Request` | Voice is missing or is not available for the selected language. |
| `400 Bad Request` | Text exceeds the 5,000-byte UTF-8 limit. |
| `503 Service Unavailable` | Google Cloud Text-to-Speech API call failed. |
| `500 Internal Server Error` | An unexpected server error occurred. |

Example validation error:

```json
{
  "success": false,
  "error": "Text exceeds the 5000-byte limit"
}
```

## 4. Retrieve Generated Audio

**Endpoint:** `GET /audio/{filename}`

Returns the generated MP3 file.

### Example request

```http
GET /audio/generated-file-uuid.mp3
```

### Successful response

- Status: `200 OK`
- Content type: `audio/mpeg`
- Body: MP3 audio data

Use the exact filename returned by the Generate Speech endpoint.

## Notes

- The backend validates the selected voice against the voices available for the requested language.
- The text limit is measured in UTF-8 bytes, not characters.
- Generated audio files are written to the backend's `generated_audio` directory.
- The API uses Google Cloud Application Default Credentials for authentication. Configure credentials securely in the deployment environment; do not commit credential files or secrets to the repository.
