
import secrets
import hashlib
import os
import hmac
from functools import wraps
from datetime import datetime, timedelta
from flask import Blueprint, request, jsonify, current_app
from database import get_db_connection

auth_bp = Blueprint("auth", __name__)


def require_auth(view_function):
    @wraps(view_function)
    def wrapper(*args, **kwargs):

        auth_header = request.headers.get("Authorization", "")

        if not auth_header.startswith("Bearer "):
            return jsonify({
                "success": False,
                "message": "Authentication required"
            }), 401

        token = auth_header[len("Bearer "):].strip()

        if not token:
            return jsonify({
                "success": False,
                "message": "Invalid authentication token"
            }), 401

        token_hash = hashlib.sha256(token.encode()).hexdigest()

        connection = get_db_connection()

        if connection is None:
            return jsonify({
                "success": False,
                "message": "Database connection failed"
            }), 500

        cursor = None

        try:
            cursor = connection.cursor(dictionary=True)

            cursor.execute("""
                SELECT v.vendor_id, v.vendor_name, v.phone
                FROM vendor_sessions s
                JOIN vendors v ON s.vendor_id = v.vendor_id
                WHERE s.token_hash = %s
                  AND s.expires_at > NOW()
                LIMIT 1
            """, (token_hash,))

            vendor = cursor.fetchone()

            if not vendor:
                return jsonify({
                    "success": False,
                    "message": "Invalid or expired session"
                }), 401

        except Exception as error:
            print("Authentication error:", error)

            return jsonify({
                "success": False,
                "message": "Authentication failed"
            }), 500

        finally:
            if cursor:
                cursor.close()
            connection.close()

        return view_function(
            *args,
            authenticated_vendor=vendor,
            **kwargs
        )

    return wrapper


# STEP 1: Login API - Check registered phone number
@auth_bp.route("/api/auth/login", methods=["POST"])
def login():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "JSON data is required"
        }), 400

    phone = str(data.get("phone", "")).strip()

    if not phone.isdigit() or len(phone) != 10:
        return jsonify({
            "status": "error",
            "message": "Enter a valid 10-digit phone number"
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

        cursor.execute("""
            SELECT vendor_id
            FROM vendors
            WHERE phone = %s
            LIMIT 1
        """, (phone,))

        vendor = cursor.fetchone()

        if not vendor:
            return jsonify({
                "status": "error",
                "message": "Account not found. Please register."
            }), 404

        return jsonify({
            "status": "success",
            "message": "Account found. OTP verification is required."
        }), 200

    except Exception as error:
        print("Login error:", error)

        return jsonify({
            "status": "error",
            "message": "Unable to process login"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# STEP 2: Generate and send OTP
@auth_bp.route("/api/auth/request-otp", methods=["POST"])
def request_otp():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "JSON data is required"
        }), 400

    phone = str(data.get("phone", "")).strip()

    if not phone.isdigit() or len(phone) != 10:
        return jsonify({
            "status": "error",
            "message": "Enter a valid 10-digit phone number"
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

        # Check whether the vendor exists
        cursor.execute(
            "SELECT vendor_id FROM vendors WHERE phone = %s LIMIT 1",
            (phone,)
        )

        vendor = cursor.fetchone()

        if not vendor:
            return jsonify({
                "status": "error",
                "message": "Account not found. Please register."
            }), 404

        # Generate a secure six-digit OTP
        otp = f"{secrets.randbelow(1000000):06d}"

        # Hash OTP before storing it
        otp_hash = hashlib.sha256(otp.encode()).hexdigest()

        # OTP expires after five minutes
        expiry = datetime.now() + timedelta(minutes=5)

        # Delete previous OTP requests for this phone
        cursor.execute(
            "DELETE FROM login_otps WHERE phone = %s",
            (phone,)
        )

        # Store new OTP hash
        cursor.execute("""
            INSERT INTO login_otps
            (phone, otp_hash, expires_at, attempts)
            VALUES (%s, %s, %s, 0)
        """, (phone, otp_hash, expiry))

        connection.commit()

        response = {
            "status": "success",
            "message": "OTP generated successfully. Valid for 5 minutes."
        }

        # Development testing only
        dev_otp_enabled = (
            os.getenv("DEV_OTP_ENABLED", "false").lower() == "true"
        )

        if current_app.debug and dev_otp_enabled:
            response["dev_otp"] = otp

        return jsonify(response), 200

    except Exception as error:
        connection.rollback()
        print("OTP generation error:", error)

        return jsonify({
            "status": "error",
            "message": "Unable to generate OTP"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# STEP 3: Verify OTP and create vendor session
@auth_bp.route("/api/auth/verify-otp", methods=["POST"])
def verify_otp():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "status": "error",
            "message": "JSON data is required"
        }), 400

    phone = str(data.get("phone", "")).strip()
    otp = str(data.get("otp", "")).strip()

    if not phone.isdigit() or len(phone) != 10:
        return jsonify({
            "status": "error",
            "message": "Enter a valid 10-digit phone number"
        }), 400

    if not otp.isdigit() or len(otp) != 6:
        return jsonify({
            "status": "error",
            "message": "Enter a valid six-digit OTP"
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

        cursor.execute("""
            SELECT otp_id, otp_hash, expires_at, attempts
            FROM login_otps
            WHERE phone = %s
            ORDER BY created_at DESC
            LIMIT 1
        """, (phone,))

        otp_record = cursor.fetchone()

        if not otp_record:
            return jsonify({
                "status": "error",
                "message": "No OTP found. Request a new OTP."
            }), 400

        if otp_record["attempts"] >= 5:
            cursor.execute(
                "DELETE FROM login_otps WHERE phone = %s",
                (phone,)
            )
            connection.commit()

            return jsonify({
                "status": "error",
                "message": "Too many attempts. Request a new OTP."
            }), 429

        if datetime.now() > otp_record["expires_at"]:
            cursor.execute(
                "DELETE FROM login_otps WHERE phone = %s",
                (phone,)
            )
            connection.commit()

            return jsonify({
                "status": "error",
                "message": "OTP expired. Request a new OTP."
            }), 400

        submitted_hash = hashlib.sha256(otp.encode()).hexdigest()

        if not hmac.compare_digest(
            submitted_hash,
            otp_record["otp_hash"]
        ):
            cursor.execute("""
                UPDATE login_otps
                SET attempts = attempts + 1
                WHERE otp_id = %s
            """, (otp_record["otp_id"],))

            connection.commit()

            return jsonify({
                "status": "error",
                "message": "Incorrect OTP."
            }), 400

        # Find the vendor
        cursor.execute("""
            SELECT vendor_id, vendor_name, phone,
                   location, preferred_language
            FROM vendors
            WHERE phone = %s
            LIMIT 1
        """, (phone,))

        vendor = cursor.fetchone()

        if not vendor:
            return jsonify({
                "status": "error",
                "message": "Vendor account not found."
            }), 404

        # Generate a secure session token
        token = secrets.token_urlsafe(32)
        token_hash = hashlib.sha256(token.encode()).hexdigest()

        session_expiry = datetime.now() + timedelta(days=30)

        cursor.execute("""
            INSERT INTO vendor_sessions
            (vendor_id, token_hash, expires_at)
            VALUES (%s, %s, %s)
        """, (
            vendor["vendor_id"],
            token_hash,
            session_expiry
        ))

        # OTP can no longer be reused
        cursor.execute(
            "DELETE FROM login_otps WHERE phone = %s",
            (phone,)
        )

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "OTP verified. Login successful.",
            "token": token,
            "vendor": vendor
        }), 200

    except Exception as error:
        connection.rollback()
        print("OTP verification error:", error)

        return jsonify({
            "status": "error",
            "message": "Unable to verify OTP"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# STEP 4: Restore an existing vendor session
@auth_bp.route("/api/auth/me", methods=["GET"])
def get_current_vendor():

    auth_header = request.headers.get("Authorization", "")
    token = auth_header.replace("Bearer ", "", 1).strip()

    if not token:
        return jsonify({
            "status": "error",
            "message": "Authentication token is required"
        }), 401

    token_hash = hashlib.sha256(token.encode()).hexdigest()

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
            SELECT v.vendor_id, v.vendor_name, v.phone,
                   v.location, v.preferred_language
            FROM vendor_sessions s
            JOIN vendors v ON s.vendor_id = v.vendor_id
            WHERE s.token_hash = %s
              AND s.expires_at > NOW()
            LIMIT 1
        """, (token_hash,))

        vendor = cursor.fetchone()

        if not vendor:
            return jsonify({
                "status": "error",
                "message": "Session expired or invalid. Please log in again."
            }), 401

        return jsonify({
            "status": "success",
            "vendor": vendor
        }), 200

    except Exception as error:
        print("Session restoration error:", error)
        return jsonify({
            "status": "error",
            "message": "Unable to restore session"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


# STEP 5: Logout and invalidate the session
@auth_bp.route("/api/auth/logout", methods=["POST"])
def logout():

    auth_header = request.headers.get("Authorization", "")
    token = auth_header.replace("Bearer ", "", 1).strip()

    if not token:
        return jsonify({
            "status": "error",
            "message": "Authentication token is required"
        }), 401

    token_hash = hashlib.sha256(token.encode()).hexdigest()

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "status": "error",
            "message": "Database connection failed"
        }), 500

    cursor = None

    try:
        cursor = connection.cursor()

        cursor.execute("""
            DELETE FROM vendor_sessions
            WHERE token_hash = %s
        """, (token_hash,))

        connection.commit()

        return jsonify({
            "status": "success",
            "message": "Logged out successfully"
        }), 200

    except Exception as error:
        connection.rollback()
        print("Logout error:", error)

        return jsonify({
            "status": "error",
            "message": "Unable to log out"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


