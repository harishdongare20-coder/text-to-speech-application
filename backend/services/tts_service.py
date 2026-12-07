from google.cloud import texttospeech


def generate_speech(text, language_code="en-US", voice_name=None):
    client = texttospeech.TextToSpeechClient()

    synthesis_input = texttospeech.SynthesisInput(text=text)

    if voice_name:
        voice = texttospeech.VoiceSelectionParams(
            language_code=language_code,
            name=voice_name
        )
    else:
        voice = texttospeech.VoiceSelectionParams(
            language_code=language_code
        )

    audio_config = texttospeech.AudioConfig(
        audio_encoding=texttospeech.AudioEncoding.MP3
    )

    response = client.synthesize_speech(
        input=synthesis_input,
        voice=voice,
        audio_config=audio_config
    )

    return response.audio_content



def get_available_voices(language_code=None):
    client = texttospeech.TextToSpeechClient()

    response = client.list_voices(
        language_code=language_code
    )

    # Voices that fail during speech generation
    excluded_voices = {
        "Achernar",
        "Achird",
        "Algenib",
        "Algieba",
        "Alnilam",
        "Aoede",
        "Autonoe",
        "Callirrhoe",
        "Charon",
        "Despina",
        "Enceladus",
        "Erinome",
        "Fenrir",
        "Gacrux",
        "Iapetus",
        "Kore",
        "Laomedeia",
        "Leda",
        "Orus",
        "Puck",
        "Pulcherrima",
        "Rasalgethi",
        "Sadachbia",
        "Sadaltager",
        "Schedar",
        "Sulafat",
        "Umbriel",
        "Vindemiatrix",
        "Zephyr",
        "Zubenelgenubi"
    }

    voices = []

    for voice in response.voices:

        short_name = voice.name.split("-")[-1]

        if short_name in excluded_voices:
            continue

        voices.append({
            "name": voice.name,
            "language_codes": list(voice.language_codes),
            "gender": texttospeech.SsmlVoiceGender(
                voice.ssml_gender
            ).name,
            "sample_rate": voice.natural_sample_rate_hertz
        })

    return voices
