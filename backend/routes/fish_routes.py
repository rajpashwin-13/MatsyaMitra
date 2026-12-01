
from flask import Blueprint, jsonify
from database import get_db_connection

fish_bp = Blueprint("fish", __name__)


@fish_bp.route("/api/fish-types", methods=["GET"])
def get_fish_types():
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
            SELECT
                fish_id,
                english_name,
                kannada_name,
                tulu_name,
                unit
            FROM fish_types
            ORDER BY english_name
        """)

        fish_types = cursor.fetchall()

        return jsonify({
            "success": True,
            "count": len(fish_types),
            "fish_types": fish_types
        }), 200

    except Exception as error:
        print("Fish API error:", error)

        return jsonify({
            "success": False,
            "message": "Unable to fetch fish types"
        }), 500

    finally:
        if cursor:
            cursor.close()
        connection.close()


