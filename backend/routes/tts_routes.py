
import os
import uuid

from flask import Blueprint, request, jsonify, send_from_directory
from google.api_core.exceptions import GoogleAPICallError

from services.tts_service import generate_speech, get_available_voices

tts_bp = Blueprint("tts", __name__)

AUDIO_FOLDER = os.path.join(
    os.path.dirname(os.path.dirname(__file__)),
    "generated_audio"
)

os.makedirs(AUDIO_FOLDER, exist_ok=True)


@tts_bp.route("/api/tts", methods=["POST"])
def generate_tts():

    # Validate Content-Type
    if not request.is_json:
        return jsonify({
            "success": False,
            "error": "Content-Type must be application/json"
        }), 400

    data = request.get_json(silent=True)

    if not isinstance(data, dict):
        return jsonify({
            "success": False,
            "error": "Invalid JSON request"
        }), 400

    text = data.get("text", "")

    if not isinstance(text, str):
        return jsonify({
            "success": False,
            "error": "Text must be a string"
        }), 400

    text = text.strip()
    language = data.get("language", "en-US")
    voice = data.get("voice")

    if not isinstance(language, str) or not language.strip():
        return jsonify({
            "success": False,
            "error": "Invalid language"
        }), 400

    if not isinstance(voice, str) or not voice.strip():
        return jsonify({
            "success": False,
            "error": "Invalid voice"
        }), 400

    language = language.strip()
    voice = voice.strip()

    if not text:
        return jsonify({
            "success": False,
            "error": "Text cannot be empty"
        }), 400

    if len(text.encode("utf-8")) > 5000:
        return jsonify({
            "success": False,
            "error": "Text exceeds the 5000-byte limit"
        }), 400

    try:
        # Fetch voices supported for the selected language
        available_voices = get_available_voices(language)

        if not available_voices:
            return jsonify({
                "success": False,
                "error": "Unsupported language"
            }), 400

        # Verify that the selected voice belongs to the language
        valid_voice = any(
            item["name"] == voice
            and language in item["language_codes"]
            for item in available_voices
        )

        if not valid_voice:
            return jsonify({
                "success": False,
                "error": "Voice is not available for the selected language"
            }), 400

        # Generate speech
        audio_data = generate_speech(
            text,
            language_code=language,
            voice_name=voice
        )

        filename = f"{uuid.uuid4()}.mp3"
        filepath = os.path.join(AUDIO_FOLDER, filename)

        with open(filepath, "wb") as audio_file:
            audio_file.write(audio_data)

        return jsonify({
            "success": True,
            "audio_url": f"/audio/{filename}"
        }), 200

    except GoogleAPICallError as e:
        print("Google TTS Error:", repr(e))
        return jsonify({
            "success": False,
            "error": "Text-to-Speech service failed"
        }), 503

    except Exception as e:
        print("Unexpected Error:", repr(e))
        return jsonify({
            "success": False,
            "error": "Internal server error"
        }), 500


@tts_bp.route("/audio/<filename>", methods=["GET"])
def get_audio(filename):
    return send_from_directory(
        AUDIO_FOLDER,
        filename,
        mimetype="audio/mpeg"
    )


@tts_bp.route("/api/voices", methods=["GET"])
def list_voices():
    language = request.args.get("language")

    try:
        voices = get_available_voices(language)

        return jsonify({
            "success": True,
            "voices": voices
        }), 200

    except GoogleAPICallError:
        return jsonify({
            "success": False,
            "error": "Unable to fetch available voices"
        }), 503

    except Exception:
        return jsonify({
            "success": False,
            "error": "Internal server error"
        }), 500
