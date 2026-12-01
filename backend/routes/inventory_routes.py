
from flask import Blueprint, jsonify
from database import get_db_connection
from routes.auth_routes import require_auth

inventory_bp = Blueprint("inventory", __name__)


@inventory_bp.route("/api/inventory/<int:vendor_id>", methods=["GET"])
@require_auth
def get_inventory(vendor_id, authenticated_vendor):

    # Prevent one vendor from accessing another vendor's inventory
    if authenticated_vendor["vendor_id"] != vendor_id:
        return jsonify({
            "success": False,
            "message": "Unauthorized access to vendor inventory"
        }), 403

    connection = get_db_connection()

    if connection is None:
        return jsonify({
            "success": False,
            "message": "Database connection failed"
        }), 500

    cursor = None

    try:
        cursor = connection.cursor(dictionary=True)

        query = """
            SELECT
                f.fish_id,
                f.english_name,
                f.kannada_name,
                f.tulu_name,
                f.unit,
                COALESCE(p.total_purchased, 0) AS total_purchased,
                COALESCE(s.total_sold, 0) AS total_sold,
                COALESCE(p.total_purchased, 0)
                    - COALESCE(s.total_sold, 0) AS available_stock
            FROM fish_types f
            LEFT JOIN (
                SELECT fish_id, SUM(quantity) AS total_purchased
                FROM purchases
                WHERE vendor_id = %s
                GROUP BY fish_id
            ) p ON f.fish_id = p.fish_id
            LEFT JOIN (
                SELECT fish_id, SUM(quantity) AS total_sold
                FROM sales
                WHERE vendor_id = %s
                GROUP BY fish_id
            ) s ON f.fish_id = s.fish_id
            WHERE COALESCE(p.total_purchased, 0) > 0
            ORDER BY f.english_name
        """

        cursor.execute(query, (vendor_id, vendor_id))
        inventory = cursor.fetchall()

        return jsonify({
            "success": True,
            "count": len(inventory),
            "inventory": inventory
        }), 200

    except Exception:
        return jsonify({
            "success": False,
            "message": "Unable to load inventory"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()
