
from flask import Flask, request, jsonify, render_template, send_from_directory
from database_manager import ExcelUserDatabase
import os

app = Flask(__name__)
db = ExcelUserDatabase()

# Serve static files
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def serve_static(filename):
    return send_from_directory('.', filename)

# API endpoints
@app.route('/api/login', methods=['POST'])
def api_login():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    
    if not username or not password:
        return jsonify({'success': False, 'message': 'Username and password required'})
    
    user = db.authenticate_user(username, password)
    if user:
        # Remove password from response
        user_safe = user.copy()
        del user_safe['password']
        return jsonify({'success': True, 'user': user_safe})
    else:
        return jsonify({'success': False, 'message': 'Invalid username or password'})

@app.route('/api/signup', methods=['POST'])
def api_signup():
    data = request.get_json()
    username = data.get('username')
    password = data.get('password')
    email = data.get('email')
    full_name = data.get('full_name')
    
    if not all([username, password, email, full_name]):
        return jsonify({'success': False, 'message': 'All fields are required'})
    
    result = db.create_user(username, password, email, full_name)
    return jsonify(result)

@app.route('/api/admin/users', methods=['GET'])
def api_admin_users():
    # This should be protected by admin authentication in production
    users = db.get_all_users()
    # Remove passwords from response
    safe_users = []
    for user in users:
        user_safe = user.copy()
        user_safe['password'] = '***HIDDEN***'
        safe_users.append(user_safe)
    return jsonify({'success': True, 'users': safe_users})

@app.route('/api/admin/users/full', methods=['GET'])
def api_admin_users_full():
    # Admin endpoint with full data including passwords
    users = db.get_all_users()
    return jsonify({'success': True, 'users': users})

@app.route('/api/admin/reset-password', methods=['POST'])
def api_admin_reset_password():
    data = request.get_json()
    username = data.get('username')
    new_password = data.get('new_password')
    
    if not username or not new_password:
        return jsonify({'success': False, 'message': 'Username and new password required'})
    
    result = db.reset_user_password(username, new_password)
    return jsonify(result)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
