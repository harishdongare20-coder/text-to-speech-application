
from flask import Flask, jsonify
from routes.tts_routes import tts_bp

app = Flask(__name__)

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
