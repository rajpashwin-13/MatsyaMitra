
from flask import Blueprint, request, jsonify
from database import get_db_connection

vendor_bp = Blueprint("vendors", __name__)


# Register a new vendor
@vendor_bp.route("/api/vendors", methods=["POST"])
def register_vendor():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "JSON data is required"
        }), 400

    vendor_name = data.get("vendor_name")
    phone = data.get("phone")
    location = data.get("location")
    preferred_language = data.get("preferred_language", "Kannada")

    if not isinstance(vendor_name, str) or not vendor_name.strip():
        return jsonify({
            "status": "error",
            "message": "Vendor name is required"
        }), 400

    if not phone or not str(phone).strip():
        return jsonify({
            "status": "error",
            "message": "Phone number is required"
        }), 400

    phone = str(phone).strip()

    if not phone.isdigit() or len(phone) != 10:
        return jsonify({
            "status": "error",
            "message": "Enter a valid 10-digit phone number"
        }), 400

    if preferred_language not in ["Kannada", "Tulu", "English"]:
        return jsonify({
            "status": "error",
            "message": "Invalid language selection"
        }), 400

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "status": "error",
            "message": "Database connection failed"
        }), 500

    cursor = None

    try:
        cursor = connection.cursor(dictionary=True)

        # Check whether phone number already exists
        cursor.execute("""
            SELECT vendor_id
            FROM vendors
            WHERE phone = %s
            LIMIT 1
        """, (phone,))

        existing_vendor = cursor.fetchone()

        if existing_vendor:
            return jsonify({
                "status": "error",
                "message": "This phone number is already registered. Please log in.",
                "vendor_id": existing_vendor["vendor_id"]
            }), 409

        # Register new vendor
        query = """
            INSERT INTO vendors
            (vendor_name, phone, location, preferred_language)
            VALUES (%s, %s, %s, %s)
        """

        values = (
            vendor_name.strip(),
            phone,
            location,
            preferred_language
        )

        cursor.execute(query, values)
        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Vendor registered successfully",
            "vendor_id": cursor.lastrowid
        }), 201

    except Exception as error:
        connection.rollback()
        print("Vendor registration error:", error)

        return jsonify({
            "status": "error",
            "message": "Unable to register vendor"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# Retrieve all vendors
@vendor_bp.route("/api/vendors", methods=["GET"])
def get_vendors():

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "status": "error",
            "message": "Database connection failed"
        }), 500

    cursor = None

    try:
        cursor = connection.cursor(dictionary=True)

        cursor.execute("""
            SELECT vendor_id, vendor_name, phone,
                   location, preferred_language, created_at
            FROM vendors
            ORDER BY vendor_id DESC
        """)

        vendors = cursor.fetchall()

        return jsonify({
            "status": "success",
            "vendors": vendors
        }), 200

    except Exception as error:
        print("Vendor retrieval error:", error)

        return jsonify({
            "status": "error",
            "message": "Unable to retrieve vendors"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()
