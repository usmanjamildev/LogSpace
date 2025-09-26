from datetime import datetime
from itsdangerous import URLSafeTimedSerializer as Serializer
from backend import db, app
from flask_sqlalchemy import SQLAlchemy

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(20), unique=True, nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    image_file = db.Column(db.String(20), nullable=False, default='default.jpg')
    password = db.Column(db.String(60), nullable=False)
    posts = db.relationship('Post', backref='author', lazy=True)

    def get_reset_token(self, expires_sec=1800):
        s = Serializer(app.config['SECRET_KEY'])
        return s.dumps({'user_id': self.id})

    @staticmethod
    def verify_reset_token(token, expires_sec=1800):
        s = Serializer(app.config['SECRET_KEY'])
        try:
            user_id = s.loads(token, max_age=expires_sec)['user_id']
        except Exception:
            return None
        return User.query.get(user_id)

    def to_dict(self):
        return {
            'id': self.id,
            'username': self.username,
            'email': self.email,
            'image_file': self.image_file
        }

    def __repr__(self):
        return f"User('{self.username}', '{self.email}', '{self.image_file}')"


class Post(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    date_posted = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)
    content = db.Column(db.Text, nullable=True)
    # user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    print("Post model loaded")

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'date_posted': self.date_posted.isoformat(),
            'content': self.content,
            # 'user_id': self.user_id,
            # 'author': {
            #     'id': self.author.id,
            #     'username': self.author.username,
            #     'image_file': self.author.image_file
            # }
        }

    def __repr__(self):
        return f"Post('{self.title}', '{self.date_posted}')"
