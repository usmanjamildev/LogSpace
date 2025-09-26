import os
import secrets
from PIL import Image
from flask import request, jsonify, current_app, send_from_directory
from backend import app, db, bcrypt, mail
from backend.models import User, Post
from flask_jwt_extended import jwt_required, create_access_token, get_jwt_identity
from flask_mail import Message
# from werkzeug.utils import secure_filename  # Not used

# Helper function to save uploaded pictures
def save_picture(form_picture):
    random_hex = secrets.token_hex(8)
    _, f_ext = os.path.splitext(form_picture.filename)
    picture_fn = random_hex + f_ext
    picture_path = os.path.join(current_app.root_path, 'static/profile_pics', picture_fn)
    
    output_size = (125, 125)
    i = Image.open(form_picture)
    i.thumbnail(output_size)
    i.save(picture_path)
    
    return picture_fn

# Authentication Routes
@app.route("/api/auth/register", methods=['POST'])
def register():
    try:
        data = request.get_json()
        
        # Validate required fields
        if not all(k in data for k in ('username', 'email', 'password')):
            return jsonify({'error': 'Missing required fields'}), 400
        
        # Check if user already exists
        if User.query.filter_by(username=data['username']).first():
            return jsonify({'error': 'Username already exists'}), 400
        
        if User.query.filter_by(email=data['email']).first():
            return jsonify({'error': 'Email already exists'}), 400
        
        # Create new user
        hashed_password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
        user = User(
            username=data['username'],
            email=data['email'],
            password=hashed_password
        )
        
        db.session.add(user)
        db.session.commit()
        
        return jsonify({'message': 'Account created successfully! You can now log in.'}), 201
        
    except Exception:
        return jsonify({'error': 'Registration failed'}), 500

@app.route("/api/auth/login", methods=['POST'])
def login():
    try:
        data = request.get_json()
        
        if not all(k in data for k in ('email', 'password')):
            return jsonify({'error': 'Missing email or password'}), 400
        
        user = User.query.filter_by(email=data['email']).first()
        
        if user and bcrypt.check_password_hash(user.password, data['password']):
            access_token = create_access_token(identity=user.id)
            return jsonify({
                'token': access_token,
                'user': user.to_dict()
            }), 200
        else:
            return jsonify({'error': 'Invalid email or password'}), 401
            
    except Exception:
        return jsonify({'error': 'Login failed'}), 500

@app.route("/api/auth/me", methods=['GET'])
@jwt_required()
def get_current_user():
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if user:
            return jsonify(user.to_dict()), 200
        else:
            return jsonify({'error': 'User not found'}), 404
            
    except Exception:
        return jsonify({'error': 'Failed to get user info'}), 500

# Posts Routes
@app.route("/api/posts", methods=['GET'])
def get_posts():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = 5
        
        posts = Post.query.order_by(Post.date_posted.desc()).paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'posts': [post.to_dict() for post in posts.items],
            'total': posts.total,
            'pages': posts.pages,
            'current_page': posts.page,
            'has_next': posts.has_next,
            'has_prev': posts.has_prev
        }), 200
        
    except Exception:
        return jsonify({'error': 'Failed to fetch posts'}), 500

@app.route("/api/posts/<int:post_id>", methods=['GET'])
def get_post(post_id):
    try:
        post = Post.query.get_or_404(post_id)
        return jsonify(post.to_dict()), 200
    except Exception:
        return jsonify({'error': 'Post not found'}), 404

@app.route("/api/posts", methods=['POST'])
# @jwt_required()
def create_post():
    try:
        # current_user_id = get_jwt_identity()
        # print(current_user_id)
        data = request.get_json()
        # print("Incoming data:", data)
        if not all(k in data for k in ('title', 'content')):
            return jsonify({'error': 'Missing title or content'}), 400
        
        print(data['title'], data['content'])
        post = Post(
            title=data['title'],
            content=data['content'],
            # user_id=current_user_id
        )
        print(post)
        db.session.add(post)
        db.session.commit()
        
        return jsonify({
            'message': 'Post created successfully!',
            'post': post.to_dict()
        }), 201
        
    except Exception:
        return jsonify({'error': 'Failed to create post'}), 500

@app.route("/api/posts/<int:post_id>", methods=['PUT'])
@jwt_required()
def update_post(post_id):
    try:
        current_user_id = get_jwt_identity()
        post = Post.query.get_or_404(post_id)
        
        if post.user_id != current_user_id:
            return jsonify({'error': 'Unauthorized'}), 403
        
        data = request.get_json()
        
        if 'title' in data:
            post.title = data['title']
        if 'content' in data:
            post.content = data['content']
        
        db.session.commit()
        
        return jsonify({
            'message': 'Post updated successfully!',
            'post': post.to_dict()
        }), 200
        
    except Exception:
        return jsonify({'error': 'Failed to update post'}), 500

@app.route("/api/posts/<int:post_id>", methods=['DELETE'])
@jwt_required()
def delete_post(post_id):
    try:
        current_user_id = get_jwt_identity()
        post = Post.query.get_or_404(post_id)
        
        if post.user_id != current_user_id:
            return jsonify({'error': 'Unauthorized'}), 403
        
        db.session.delete(post)
        db.session.commit()
        
        return jsonify({'message': 'Post deleted successfully!'}), 200
        
    except Exception:
        return jsonify({'error': 'Failed to delete post'}), 500

@app.route("/api/users/<string:username>/posts", methods=['GET'])
def get_user_posts(username):
    try:
        page = request.args.get('page', 1, type=int)
        per_page = 5
        
        user = User.query.filter_by(username=username).first_or_404()
        posts = Post.query.filter_by(user_id=user.id)\
            .order_by(Post.date_posted.desc())\
            .paginate(page=page, per_page=per_page, error_out=False)
        
        return jsonify({
            'user': user.to_dict(),
            'posts': [post.to_dict() for post in posts.items],
            'total': posts.total,
            'pages': posts.pages,
            'current_page': posts.page,
            'has_next': posts.has_next,
            'has_prev': posts.has_prev
        }), 200
        
    except Exception:
        return jsonify({'error': 'User not found'}), 404

# Account Management Routes
@app.route("/api/account", methods=['GET'])
@jwt_required()
def get_account():
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if user:
            return jsonify(user.to_dict()), 200
        else:
            return jsonify({'error': 'User not found'}), 404
            
    except Exception:
        return jsonify({'error': 'Failed to get account info'}), 500

@app.route("/api/account", methods=['PUT'])
@jwt_required()
def update_account():
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        data = request.get_json()
        
        # Check if username is being changed and if it's available
        if 'username' in data and data['username'] != user.username:
            if User.query.filter_by(username=data['username']).first():
                return jsonify({'error': 'Username already taken'}), 400
            user.username = data['username']
        
        # Check if email is being changed and if it's available
        if 'email' in data and data['email'] != user.email:
            if User.query.filter_by(email=data['email']).first():
                return jsonify({'error': 'Email already taken'}), 400
            user.email = data['email']
        
        db.session.commit()
        
        return jsonify({
            'message': 'Account updated successfully!',
            'user': user.to_dict()
        }), 200
        
    except Exception:
        return jsonify({'error': 'Failed to update account'}), 500

@app.route("/api/account/upload-picture", methods=['POST'])
@jwt_required()
def upload_profile_picture():
    try:
        current_user_id = get_jwt_identity()
        user = User.query.get(current_user_id)
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        if 'picture' not in request.files:
            return jsonify({'error': 'No file uploaded'}), 400
        
        file = request.files['picture']
        
        if file.filename == '':
            return jsonify({'error': 'No file selected'}), 400
        
        if file and allowed_file(file.filename):
            picture_file = save_picture(file)
            user.image_file = picture_file
            db.session.commit()
            
            return jsonify({
                'message': 'Profile picture updated successfully!',
                'user': user.to_dict()
            }), 200
        else:
            return jsonify({'error': 'Invalid file type'}), 400
            
    except Exception:
        return jsonify({'error': 'Failed to upload picture'}), 500

def allowed_file(filename):
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

# Password Reset Routes
@app.route("/api/reset_password", methods=['POST'])
def reset_request():
    try:
        data = request.get_json()
        
        if 'email' not in data:
            return jsonify({'error': 'Email is required'}), 400
        
        user = User.query.filter_by(email=data['email']).first()
        
        if user:
            send_reset_email(user)
            return jsonify({'message': 'An email has been sent with instructions to reset your password.'}), 200
        else:
            return jsonify({'error': 'No account found with that email address.'}), 404
            
    except Exception:
        return jsonify({'error': 'Failed to send reset email'}), 500

@app.route("/api/reset_password/<token>", methods=['POST'])
def reset_token(token):
    try:
        user = User.verify_reset_token(token)
        if user is None:
            return jsonify({'error': 'That is an invalid or expired token'}), 400
        
        data = request.get_json()
        
        if 'password' not in data:
            return jsonify({'error': 'Password is required'}), 400
        
        hashed_password = bcrypt.generate_password_hash(data['password']).decode('utf-8')
        user.password = hashed_password
        db.session.commit()
        
        return jsonify({'message': 'Your password has been updated! You are now able to log in'}), 200
        
    except Exception:
        return jsonify({'error': 'Failed to reset password'}), 500

def send_reset_email(user):
    token = user.get_reset_token()
    msg = Message(
        'Password Reset Request',
        sender='noreply@demo.com',
        recipients=[user.email]
    )
    msg.body = f'''To reset your password, visit the following link:
http://localhost:3000/reset-password/{token}

If you did not make this request then simply ignore this email and no changes will be made.
'''
    mail.send(msg)

# Static File Serving Route
@app.route("/api/static/profile_pics/<filename>")
def uploaded_file(filename):
    return send_from_directory(os.path.join(current_app.root_path, 'static/profile_pics'), filename)

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True)
