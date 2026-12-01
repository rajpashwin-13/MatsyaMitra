
from flask import Blueprint, jsonify, request
from database import get_db_connection
from routes.auth_routes import require_auth

purchase_bp = Blueprint("purchase", __name__)


@purchase_bp.route("/api/purchases", methods=["POST"])
@require_auth
def add_purchase(authenticated_vendor):
    data = request.get_json(silent=True) or {}

    # Never trust vendor_id sent by the mobile app.
    # Use the vendor authenticated by the session token.
    vendor_id = authenticated_vendor["vendor_id"]

    fish_id = data.get("fish_id")
    quantity = data.get("quantity")
    price_per_kg = data.get("price_per_kg")
    purchase_date = data.get("purchase_date")

    if not all([
        fish_id,
        quantity,
        price_per_kg,
        purchase_date
    ]):
        return jsonify({
            "success": False,
            "message": "All purchase fields are required"
        }), 400

    try:
        vendor_id = int(vendor_id)
        fish_id = int(fish_id)
        quantity = float(quantity)
        price_per_kg = float(price_per_kg)

        if vendor_id <= 0 or fish_id <= 0:
            raise ValueError("Invalid vendor or fish ID")

        if quantity <= 0 or price_per_kg <= 0:
            raise ValueError(
                "Quantity and price must be greater than zero"
            )

    except (ValueError, TypeError):
        return jsonify({
            "success": False,
            "message": "Please provide valid IDs, quantity and price"
        }), 400

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "success": False,
            "message": "Database connection failed"
        }), 500

    cursor = None

    try:
        cursor = connection.cursor()

        cursor.execute(
            """
            INSERT INTO purchases
                (vendor_id, fish_id, quantity, price_per_kg, purchase_date)
            VALUES (%s, %s, %s, %s, %s)
            """,
            (vendor_id, fish_id, quantity, price_per_kg, purchase_date)
        )

        connection.commit()
        purchase_id = cursor.lastrowid

        return jsonify({
            "success": True,
            "message": "Purchase recorded successfully",
            "purchase_id": purchase_id
        }), 201

    except Exception as error:
        connection.rollback()
        print("Purchase API error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to record purchase"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()

