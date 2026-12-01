from flask import Flask, jsonify
from flask_cors import CORS

from database import get_db_connection

from routes.fish_routes import fish_bp

from routes.vendor_routes import vendor_bp

from routes.purchase_routes import purchase_bp

from routes.inventory_routes import inventory_bp

from routes.auth_routes import auth_bp

app = Flask(__name__)
CORS(app)

app.register_blueprint(vendor_bp)
app.register_blueprint(fish_bp)
app.register_blueprint(purchase_bp)
app.register_blueprint(inventory_bp)
app.register_blueprint(auth_bp)

@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to MatsyaMitra API",
        "status": "running"
    })


@app.route("/api/health")
def health():
    return jsonify({
        "status": "healthy",
        "project": "MatsyaMitra"
    })


@app.route("/api/db-test")
def db_test():

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "status": "error",
            "message": "Database connection failed"
        }), 500

    connection.close()

    return jsonify({
        "status": "success",
        "message": "MatsyaMitra database connected successfully"
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", debug=True, port=5000)