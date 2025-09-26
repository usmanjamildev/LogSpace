import os
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_mail import Mail
from flask_cors import CORS
from flask_jwt_extended import JWTManager

app = Flask(__name__)

app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY') or 'fd8f9b8ffe0306f346cdc5ef2f87d140'
app.config['SQLALCHEMY_DATABASE_URI'] = 'postgresql://postgres:2547@localhost:5432/mydb'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

# JWT Configuration
app.config['JWT_SECRET_KEY'] ='jwt-secret-string'
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = False  # Tokens don't expire for simplicity

# Mail Configuration
app.config['MAIL_SERVER'] = os.environ.get('MAIL_SERVER') or 'smtp.gmail.com'
app.config['MAIL_PORT'] = int(os.environ.get('MAIL_PORT') or 587)
app.config['MAIL_USE_TLS'] = os.environ.get('MAIL_USE_TLS', 'True').lower() == 'true'
app.config['MAIL_USERNAME'] = os.environ.get('MAIL_USERNAME') or "usmanjamil876@gmail.com"
app.config['MAIL_PASSWORD'] = os.environ.get('MAIL_PASSWORD') or "jbfo cfvy fxvb tvwa"
app.config['MAIL_DEFAULT_SENDER'] = os.environ.get('MAIL_USERNAME')

# File Upload Configuration
app.config['UPLOAD_FOLDER'] = 'static/profile_pics'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

CORS(app, origins=['http://localhost:3000', 'http://127.0.0.1:3000'])

# Initialize extensions
mail = Mail(app)
db = SQLAlchemy(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)

# Create upload directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

from backend import routes
