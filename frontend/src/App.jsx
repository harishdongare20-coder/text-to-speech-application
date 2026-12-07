
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [language, setLanguage] = useState('en-US')
  const [voices, setVoices] = useState([])
  const [voice, setVoice] = useState('')
  const [loadingVoices, setLoadingVoices] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  const [generating, setGenerating] = useState(false)
  const [audioUrl, setAudioUrl] = useState('')
  const [error, setError] = useState('')

  const MAX_CHARACTERS = 500

  const wordCount = text.trim()
    ? text.trim().split(/\s+/).length
    : 0

  // Safely read the server response
  const getResponseData = async (response) => {
    const contentType = response.headers.get('content-type') || ''

    if (!contentType.includes('application/json')) {
      if (!response.ok) {
        throw new Error('Unable to connect to the server. Please try again.')
      }

      throw new Error('The server returned an invalid response.')
    }

    return await response.json()
  }

  // User-friendly error messages
  const getFriendlyError = (err) => {
    if (err instanceof TypeError) {
      return 'Unable to connect to the server. Please check your connection and try again.'
    }

    return err.message || 'Something went wrong. Please try again.'
  }

  // Fetch available voices when language changes
  useEffect(() => {
    const fetchVoices = async () => {
      setLoadingVoices(true)
      setVoiceError('')
      setVoices([])
      setVoice('')
      setAudioUrl('')

      try {
        const response = await fetch(
          `/api/voices?language=${encodeURIComponent(language)}`
        )

        const data = await getResponseData(response)

        if (!response.ok || !data.success) {
          throw new Error(data.error || 'Unable to load voices.')
        }

        setVoices(data.voices)

        if (data.voices.length > 0) {
          setVoice(data.voices[0].name)
        }
      } catch (err) {
        setVoiceError(getFriendlyError(err))
      } finally {
        setLoadingVoices(false)
      }
    }

    fetchVoices()
  }, [language])

  // Generate speech using Flask API
  const handleGenerate = async () => {
    setError('')
    setAudioUrl('')

    if (!text.trim()) {
      setError('Please enter some text.')
      return
    }

    if (!voice) {
      setError('Please select an available voice.')
      return
    }

    setGenerating(true)

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          language: language,
          voice: voice,
        }),
      })

      const data = await getResponseData(response)

      if (!response.ok || !data.success) {
        throw new Error(data.error || 'Speech generation failed.')
      }

      setAudioUrl(data.audio_url)
    } catch (err) {
      setError(getFriendlyError(err))
    } finally {
      setGenerating(false)
    }
  }

  // Clear text and generated audio
  const handleClear = () => {
    setText('')
    setAudioUrl('')
    setError('')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white p-6">
      <div className="max-w-3xl mx-auto">

        <h1 className="text-3xl font-bold text-center mt-8">
          Text to Speech Converter
        </h1>

        <p className="text-slate-400 text-center mt-3 mb-8">
          Convert your text into natural-sounding speech.
        </p>

        {/* Text Input */}
        <div className="bg-slate-900 p-6 rounded-2xl">
          <label className="block text-lg font-semibold mb-3">
            Enter Your Text
          </label>

          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value.slice(0, MAX_CHARACTERS))
              setAudioUrl('')
              setError('')
            }}
            placeholder="Type or paste your text here..."
            maxLength={MAX_CHARACTERS}
            className="w-full h-48 bg-slate-800 border border-slate-700 rounded-xl p-4 text-white outline-none focus:border-blue-500 resize-none"
          />

          <p className="text-xs text-slate-500 mt-2">
            Maximum {MAX_CHARACTERS} characters
          </p>

          <div className="flex justify-between text-sm text-slate-400 mt-3">
            <span>
              Characters: {text.length}/{MAX_CHARACTERS}
            </span>
            <span>Words: {wordCount}</span>
          </div>

          <button
            onClick={handleClear}
            disabled={!text && !audioUrl && !error}
            className="mt-4 w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-semibold py-3 rounded-xl"
          >
            Clear Text
          </button>
        </div>

        {/* Language Selection */}
        <div className="bg-slate-900 p-6 rounded-2xl mt-6">
          <label className="block text-lg font-semibold mb-3">
            Select Language
          </label>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white"
          >
            <option value="en-US">English</option>
            <option value="hi-IN">Hindi</option>
            <option value="mr-IN">Marathi</option>
          </select>
        </div>

        {/* Voice Selection */}
        <div className="bg-slate-900 p-6 rounded-2xl mt-6">
          <label className="block text-lg font-semibold mb-3">
            Select Voice
          </label>

          <select
            value={voice}
            onChange={(e) => {
              setVoice(e.target.value)
              setAudioUrl('')
            }}
            disabled={loadingVoices || voices.length === 0}
            className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-white disabled:opacity-50"
          >
            {loadingVoices && (
              <option value="">Loading voices...</option>
            )}

            {!loadingVoices && voices.length === 0 && (
              <option value="">No voices available</option>
            )}

            {voices.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name} ({item.gender})
              </option>
            ))}
          </select>

          {voiceError && (
            <p className="text-red-400 text-sm mt-3">
              {voiceError}
            </p>
          )}

          {!loadingVoices && !voiceError && voices.length > 0 && (
            <p className="text-slate-400 text-sm mt-3">
              {voices.length} voices available
            </p>
          )}
        </div>

        {/* Generate Speech */}
        <button
          onClick={handleGenerate}
          disabled={generating || loadingVoices || !voice}
          className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-4 rounded-xl"
        >
          {generating ? 'Generating Speech...' : 'Generate Speech'}
        </button>

        {error && (
          <p className="text-red-400 text-sm mt-4 text-center">
            {error}
          </p>
        )}

        {/* Generated Audio */}
        {audioUrl && (
          <div className="bg-slate-900 p-6 rounded-2xl mt-6">
            <h2 className="text-lg font-semibold mb-3">
              Speech Generated Successfully!
            </h2>

            <audio
              controls
              className="w-full"
              src={audioUrl}
            />

            <a
              href={audioUrl}
              download="generated-speech.mp3"
              className="block text-center mt-4 bg-green-600 hover:bg-green-700 py-3 rounded-xl font-semibold"
            >
              Download Audio
            </a>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
