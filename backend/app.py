
import os

from flask import Flask, jsonify
from flask_cors import CORS
from routes.tts_routes import tts_bp

app = Flask(__name__)

# Allow requests from the configured frontend origin.
frontend_origin = os.getenv(
    "FRONTEND_ORIGIN",
    "http://localhost:5173"
)

CORS(
    app,
    resources={
        r"/api/*": {"origins": frontend_origin},
        r"/audio/*": {"origins": frontend_origin}
    }
)

# Register Text-to-Speech routes
app.register_blueprint(tts_bp)


@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "success": True,
        "message": "Text-to-Speech API is running"
    })


if __name__ == "__main__":
    app.run(debug=True)
