"""
Portfolio Backend API - Flask Application
Modern Portfolio Website with Admin Dashboard
"""

from flask import Flask, jsonify, request, render_template, redirect, url_for, session, send_file
from flask_cors import CORS
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from sqlalchemy import text
from functools import wraps
from werkzeug.security import generate_password_hash, check_password_hash
from werkzeug.utils import secure_filename
import os
import time
from datetime import datetime
import json
import secrets

# Initialize Flask app
app = Flask(__name__)
# Enable CORS specifically for API endpoints to allow frontend requests
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Dynamic check for production environment (e.g. PythonAnywhere)
IS_PRODUCTION = os.environ.get('PYTHONANYWHERE_DOMAIN') is not None or os.environ.get('FLASK_ENV') == 'production'

# Configuration
base_dir = os.path.abspath(os.path.dirname(__file__))
default_db = 'sqlite:///' + os.path.join(base_dir, 'portfolio.db')

app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', default_db)
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'your-secret-key-change-this-in-production')
app.config['UPLOAD_FOLDER'] = os.path.join('static', 'uploads', 'projects')
app.config['RESUME_UPLOAD_FOLDER'] = os.path.join('static', 'uploads', 'resume')
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size overall

# ── Session Cookie Security ──
app.config['SESSION_COOKIE_HTTPONLY'] = True   # Blocks JS/XSS from reading session cookie
app.config['SESSION_COOKIE_SECURE'] = True if IS_PRODUCTION else False # Cookie only sent over HTTPS in production
app.config['SESSION_COOKIE_SAMESITE'] = 'Lax'  # CSRF protection
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'webp', 'gif'}

# Create uploads folder if it doesn't exist
os.makedirs(os.path.join(app.root_path, app.config['UPLOAD_FOLDER']), exist_ok=True)
os.makedirs(os.path.join(app.root_path, app.config['RESUME_UPLOAD_FOLDER']), exist_ok=True)

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def allowed_resume_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() == 'pdf'

# Initialize Database
db = SQLAlchemy(app)
migrate = Migrate(app, db)

# ==================== DATABASE MODELS ====================

class Admin(db.Model):
    """Admin user model"""
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def set_password(self, password):
        self.password = generate_password_hash(password)

    def check_password(self, password):
        return check_password_hash(self.password, password)


class Project(db.Model):
    """Project model"""
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text, nullable=False)
    image = db.Column(db.String(255))
    project_url = db.Column(db.String(255))
    github_url = db.Column(db.String(255))
    category = db.Column(db.String(50), default='All')
    technologies = db.Column(db.String(500))  # Comma-separated
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    is_featured = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'description': self.description,
            'image': self.image,
            'project_url': self.project_url,
            'github_url': self.github_url,
            'category': self.category,
            'technologies': [t.strip() for t in self.technologies.split(',')] if self.technologies else [],
            'created_at': self.created_at.isoformat(),
            'is_featured': self.is_featured
        }


class Skill(db.Model):
    """Skill model"""
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    category = db.Column(db.String(50), nullable=False)  # Frontend, Backend, Tools, etc.
    proficiency = db.Column(db.Integer, default=80)  # 0-100 percentage
    icon = db.Column(db.String(255))
    is_featured = db.Column(db.Boolean, default=False)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'category': self.category,
            'proficiency': self.proficiency,
            'icon': self.icon,
            'is_featured': self.is_featured
        }


class Experience(db.Model):
    """Experience model"""
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(200), nullable=False)
    company = db.Column(db.String(200), nullable=False)
    description = db.Column(db.Text)
    start_date = db.Column(db.String(20), nullable=False)
    end_date = db.Column(db.String(20))
    location = db.Column(db.String(100))
    type = db.Column(db.String(50), default='work')  # work, education

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'company': self.company,
            'description': self.description,
            'start_date': self.start_date,
            'end_date': self.end_date,
            'location': self.location,
            'type': self.type
        }

class AboutCard(db.Model):
    """About Me section card model"""
    id = db.Column(db.Integer, primary_key=True)
    heading = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=False)

    def to_dict(self):
        return {
            'id': self.id,
            'heading': self.heading,
            'description': self.description
        }


class Education(db.Model):
    """Independent Education model"""
    id = db.Column(db.Integer, primary_key=True)
    degree = db.Column(db.String(200), nullable=False)
    institution = db.Column(db.String(200), nullable=False)
    start_date = db.Column(db.String(20), nullable=False)
    end_date = db.Column(db.String(20))
    location = db.Column(db.String(100))
    description = db.Column(db.Text)

    def to_dict(self):
        return {
            'id': self.id,
            'degree': self.degree,
            'institution': self.institution,
            'start_date': self.start_date,
            'end_date': self.end_date,
            'location': self.location,
            'description': self.description
        }


class SiteContent(db.Model):
    """Dynamic site content model"""
    id = db.Column(db.Integer, primary_key=True)
    key = db.Column(db.String(100), unique=True, nullable=False)
    value = db.Column(db.Text, nullable=False)

    def to_dict(self):
        return {
            'key': self.key,
            'value': self.value
        }


class Contact(db.Model):
    """Contact information model"""
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), nullable=False)
    linkedin_url = db.Column(db.String(255))
    github_url = db.Column(db.String(255))
    location = db.Column(db.String(200))
    tagline = db.Column(db.String(500))

    def to_dict(self):
        return {
            'email': self.email,
            'linkedin_url': self.linkedin_url,
            'github_url': self.github_url,
            'location': self.location,
            'tagline': self.tagline
        }


class Message(db.Model):
    """Contact form message model"""
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), nullable=False)
    message_text = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'email': self.email,
            'message_text': self.message_text,
            'created_at': self.created_at.strftime('%Y-%m-%d %H:%M:%S')
        }


# ==================== DECORATORS ====================

def login_required(f):
    """Decorator to check if admin is logged in"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin_id' not in session:
            return redirect(url_for('admin_login'))
        return f(*args, **kwargs)
    return decorated_function


def api_login_required(f):
    """Decorator for API endpoints with CSRF protection for unsafe methods"""
    @wraps(f)
    def decorated_function(*args, **kwargs):
        if 'admin_id' not in session:
            return jsonify({'error': 'Unauthorized'}), 401
            
        # CSRF validation for state-changing methods
        if request.method in ['POST', 'PUT', 'DELETE']:
            token = request.headers.get('X-CSRFToken')
            if not token or token != session.get('csrf_token'):
                return jsonify({'error': 'CSRF token missing or invalid'}), 403
                
        return f(*args, **kwargs)
    return decorated_function

# ── CSRF Context Processor ──
@app.context_processor
def inject_csrf_token():
    # Make csrf_token available to all Jinja templates
    return dict(csrf_token=session.get('csrf_token', ''))


# ==================== API ROUTES ====================

# ---- Public API Endpoints ----

@app.route('/api/projects', methods=['GET'])
def get_projects():
    """Get all projects"""
    category = request.args.get('category')
    if category and category != 'All':
        projects = Project.query.filter_by(category=category).all()
    else:
        projects = Project.query.all()
    return jsonify([p.to_dict() for p in projects])


@app.route('/api/projects/<int:project_id>', methods=['GET'])
def get_project(project_id):
    """Get single project"""
    project = Project.query.get_or_404(project_id)
    return jsonify(project.to_dict())


@app.route('/api/skills', methods=['GET'])
def get_skills():
    """Get all skills grouped by category"""
    skills = Skill.query.all()
    grouped = {}
    for skill in skills:
        if skill.category not in grouped:
            grouped[skill.category] = []
        grouped[skill.category].append(skill.to_dict())
    return jsonify(grouped)


@app.route('/api/experience', methods=['GET'])
def get_experience():
    """Get work experience only"""
    work = Experience.query.filter_by(type='work').all()
    return jsonify({
        'work': [e.to_dict() for e in work]
    })


@app.route('/api/education', methods=['GET'])
def get_education():
    """Get all education entries"""
    entries = Education.query.order_by(Education.start_date.desc()).all()
    return jsonify([e.to_dict() for e in entries])


@app.route('/api/about_cards', methods=['GET'])
def get_about_cards():
    """Get all about section cards"""
    cards = AboutCard.query.all()
    return jsonify([c.to_dict() for c in cards])


@app.route('/api/content/<key>', methods=['GET'])
def get_content(key):
    """Get dynamic content"""
    content = SiteContent.query.filter_by(key=key).first_or_404()
    return jsonify(content.to_dict())


@app.route('/api/content', methods=['GET'])
def get_all_content():
    """Get all dynamic content"""
    content = SiteContent.query.all()
    return jsonify({c.key: c.value for c in content})

@app.route('/api/resume/download', methods=['GET'])
def download_resume():
    """Force download of the resume with the original uploaded filename"""
    content = SiteContent.query.filter_by(key='resume_file').first()
    if not content or not content.value:
        return jsonify({'error': 'Resume not found'}), 404
        
    file_path = os.path.join(app.root_path, content.value.lstrip('/'))
    if not os.path.exists(file_path):
        return jsonify({'error': 'Resume file missing from server'}), 404
        
    # Use the original filename the admin uploaded
    name_entry = SiteContent.query.filter_by(key='resume_original_name').first()
    download_name = name_entry.value if name_entry and name_entry.value else 'Resume.pdf'
    
    # Return file with Content-Disposition: attachment to force download
    response = send_file(file_path)
    response.headers["Content-Disposition"] = f'attachment; filename="{download_name}"'
    return response


@app.route('/api/messages', methods=['POST'])
def submit_message():
    """Receive and save contact form message"""
    data = request.json
    if not data or not data.get('name') or not data.get('email') or not data.get('message'):
        return jsonify({'error': 'All fields are required'}), 400
    
    message = Message(
        name=data.get('name'),
        email=data.get('email'),
        message_text=data.get('message')
    )
    db.session.add(message)
    db.session.commit()
    return jsonify({'success': 'Message sent successfully!'}), 201


@app.route('/api/contact', methods=['GET'])
def get_contact():
    """Get contact information"""
    contact = Contact.query.first()
    if not contact:
        return jsonify({})
    return jsonify(contact.to_dict())


@app.route('/api/admin/contact', methods=['PUT'])
@api_login_required
def update_contact():
    """Update contact information"""
    contact = Contact.query.first()
    if not contact:
        contact = Contact()
        db.session.add(contact)
    
    data = request.json
    contact.email = data.get('email', contact.email)
    contact.linkedin_url = data.get('linkedin_url', contact.linkedin_url)
    contact.github_url = data.get('github_url', contact.github_url)
    contact.location = data.get('location', contact.location)
    contact.tagline = data.get('tagline', contact.tagline)
    
    db.session.commit()
    return jsonify(contact.to_dict())


# ---- Admin UI Routes ----

@app.route('/api/admin/projects', methods=['POST'])
@api_login_required
def create_project():
    """Create new project with file upload"""
    title = request.form.get('title')
    description = request.form.get('description')
    url = request.form.get('url')
    github = request.form.get('github')
    technologies = request.form.get('technologies', '')
    featured = request.form.get('featured') == 'true'

    image_path = None
    if 'project_image' in request.files:
        file = request.files['project_image']
        if file and allowed_file(file.filename):
            filename = secure_filename(f"{datetime.now().timestamp()}_{file.filename}")
            file.save(os.path.join(app.root_path, app.config['UPLOAD_FOLDER'], filename))
            image_path = f"/static/uploads/projects/{filename}"

    project = Project(
        title=title,
        description=description,
        image=image_path,
        project_url=url,
        github_url=github,
        category='',  # Simplified: no categories
        technologies=technologies,
        is_featured=featured
    )
    db.session.add(project)
    db.session.commit()
    return jsonify(project.to_dict()), 201


@app.route('/api/admin/projects/<int:project_id>', methods=['PUT'])
@api_login_required
def update_project(project_id):
    """Update project with optional file upload"""
    project = Project.query.get_or_404(project_id)
    
    project.title = request.form.get('title', project.title)
    project.description = request.form.get('description', project.description)
    project.project_url = request.form.get('url', project.project_url)
    project.github_url = request.form.get('github', project.github_url)
    project.technologies = request.form.get('technologies', project.technologies)
    project.is_featured = request.form.get('featured') == 'true'
    project.category = ''  # Simplified: no categories

    # Check if a new file is actually uploaded
    if 'project_image' in request.files:
        file = request.files['project_image']
        if file and file.filename != '' and allowed_file(file.filename):
            # Delete old image if it exists
            if project.image:
                old_path = os.path.join(app.root_path, project.image.lstrip('/'))
                if os.path.exists(old_path):
                    try:
                        os.remove(old_path)
                    except Exception as e:
                        print(f"Error deleting old image: {e}")
            
            filename = secure_filename(f"{datetime.now().timestamp()}_{file.filename}")
            file.save(os.path.join(app.root_path, app.config['UPLOAD_FOLDER'], filename))
            project.image = f"/static/uploads/projects/{filename}"

    db.session.commit()
    return jsonify(project.to_dict())


@app.route('/api/admin/projects/<int:project_id>', methods=['DELETE'])
@api_login_required
def delete_project(project_id):
    """Delete project and cleanup image"""
    project = Project.query.get_or_404(project_id)
    if project.image:
        old_path = os.path.join(app.root_path, project.image.lstrip('/'))
        if os.path.exists(old_path):
            os.remove(old_path)
    db.session.delete(project)
    db.session.commit()
    return '', 204


@app.route('/api/admin/skills', methods=['POST'])
@api_login_required
def create_skill():
    """Create new skill"""
    data = request.json
    skill = Skill(
        name=data.get('name'),
        category=data.get('category'),
        proficiency=data.get('proficiency', 80),
        icon=data.get('icon')
    )
    db.session.add(skill)
    db.session.commit()
    return jsonify(skill.to_dict()), 201


@app.route('/api/admin/skills/<int:skill_id>', methods=['PUT'])
@api_login_required
def update_skill(skill_id):
    """Update skill"""
    skill = Skill.query.get_or_404(skill_id)
    data = request.json
    skill.name = data.get('name', skill.name)
    skill.category = data.get('category', skill.category)
    skill.proficiency = data.get('proficiency', skill.proficiency)
    skill.icon = data.get('icon', skill.icon)
    db.session.commit()
    return jsonify(skill.to_dict())


@app.route('/api/admin/skills/<int:skill_id>', methods=['DELETE'])
@api_login_required
def delete_skill(skill_id):
    """Delete skill"""
    skill = Skill.query.get_or_404(skill_id)
    db.session.delete(skill)
    db.session.commit()
    return '', 204


@app.route('/api/admin/skills/<int:skill_id>/toggle_star', methods=['PUT'])
@api_login_required
def toggle_skill_star(skill_id):
    """Toggle is_featured status of a skill"""
    skill = Skill.query.get_or_404(skill_id)
    skill.is_featured = not skill.is_featured
    db.session.commit()
    return jsonify({'status': 'success', 'is_featured': skill.is_featured})


@app.route('/api/admin/experience', methods=['POST'])
@api_login_required
def create_experience():
    """Create new experience"""
    data = request.json
    experience = Experience(
        title=data.get('title'),
        company=data.get('company'),
        description=data.get('description'),
        start_date=data.get('start_date'),
        end_date=data.get('end_date'),
        location=data.get('location'),
        type=data.get('type', 'work')
    )
    db.session.add(experience)
    db.session.commit()
    return jsonify(experience.to_dict()), 201


@app.route('/api/admin/experience/<int:experience_id>', methods=['PUT'])
@api_login_required
def update_experience(experience_id):
    """Update experience"""
    experience = Experience.query.get_or_404(experience_id)
    data = request.json
    experience.title = data.get('title', experience.title)
    experience.company = data.get('company', experience.company)
    experience.description = data.get('description', experience.description)
    experience.start_date = data.get('start_date', experience.start_date)
    experience.end_date = data.get('end_date', experience.end_date)
    experience.location = data.get('location', experience.location)
    experience.type = data.get('type', experience.type)
    db.session.commit()
    return jsonify(experience.to_dict())


@app.route('/api/admin/experience/<int:experience_id>', methods=['DELETE'])
@api_login_required
def delete_experience(experience_id):
    """Delete experience"""
    experience = Experience.query.get_or_404(experience_id)
    db.session.delete(experience)
    db.session.commit()
    return '', 204


@app.route('/api/admin/about_cards', methods=['POST'])
@api_login_required
def create_about_card():
    """Create new about card (Limit 6)"""
    if AboutCard.query.count() >= 6:
        return jsonify({'error': 'Maximum of 6 cards allowed'}), 400
    
    data = request.json
    card = AboutCard(
        heading=data.get('heading'),
        description=data.get('description')
    )
    db.session.add(card)
    db.session.commit()
    return jsonify(card.to_dict()), 201


@app.route('/api/admin/about_cards/<int:card_id>', methods=['PUT'])
@api_login_required
def update_about_card(card_id):
    """Update about card"""
    card = AboutCard.query.get_or_404(card_id)
    data = request.json
    card.heading = data.get('heading', card.heading)
    card.description = data.get('description', card.description)
    db.session.commit()
    return jsonify(card.to_dict())


@app.route('/api/admin/about_cards/<int:card_id>', methods=['DELETE'])
@api_login_required
def delete_about_card(card_id):
    """Delete about card"""
    card = AboutCard.query.get_or_404(card_id)
    db.session.delete(card)
    db.session.commit()
    return '', 204


@app.route('/api/admin/education', methods=['POST'])
@api_login_required
def create_education():
    """Create new education entry"""
    data = request.json
    entry = Education(
        degree=data.get('degree'),
        institution=data.get('institution'),
        start_date=data.get('start_date'),
        end_date=data.get('end_date'),
        location=data.get('location'),
        description=data.get('description')
    )
    db.session.add(entry)
    db.session.commit()
    return jsonify(entry.to_dict()), 201


@app.route('/api/admin/education/<int:edu_id>', methods=['PUT'])
@api_login_required
def update_education(edu_id):
    """Update education entry"""
    entry = Education.query.get_or_404(edu_id)
    data = request.json
    entry.degree = data.get('degree', entry.degree)
    entry.institution = data.get('institution', entry.institution)
    entry.start_date = data.get('start_date', entry.start_date)
    entry.end_date = data.get('end_date', entry.end_date)
    entry.location = data.get('location', entry.location)
    entry.description = data.get('description', entry.description)
    db.session.commit()
    return jsonify(entry.to_dict())


@app.route('/api/admin/education/<int:edu_id>', methods=['DELETE'])
@api_login_required
def delete_education(edu_id):
    """Delete education entry"""
    entry = Education.query.get_or_404(edu_id)
    db.session.delete(entry)
    db.session.commit()
    return '', 204


@app.route('/api/admin/content', methods=['POST'])
@api_login_required
def update_content():
    """Update dynamic content"""
    data = request.json
    for key, value in data.items():
        content = SiteContent.query.filter_by(key=key).first()
        if content:
            content.value = value
        else:
            content = SiteContent(key=key, value=value)
            db.session.add(content)
    db.session.commit()
    return jsonify({'success': True})

@app.route('/api/admin/resume', methods=['POST'])
@api_login_required
def upload_resume():
    """Upload Resume PDF — Hardened with 3 security layers"""
    if 'resume_file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
        
    file = request.files['resume_file']
    
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400

    # ── SECURITY LAYER 1: Path Traversal Protection ──
    # secure_filename strips all dangerous characters (../ etc.)
    sanitized_original = secure_filename(file.filename)
    if not sanitized_original:
        # Fallback: generate a clean timestamp-based name if the original was entirely stripped
        sanitized_original = f"resume_{int(datetime.utcnow().timestamp())}.pdf"

    # ── SECURITY LAYER 2: Strict MIME-Type Validation ──
    # 2a. Check the client-declared MIME type
    if file.mimetype != 'application/pdf':
        return jsonify({'error': 'Only PDF files are allowed (invalid MIME type)'}), 400
    
    # 2b. Check the file extension
    if not allowed_resume_file(file.filename):
        return jsonify({'error': 'Only PDF files are allowed (invalid extension)'}), 400
    
    # 2c. Read the actual file header bytes (magic number) to verify content
    # A genuine PDF always starts with %PDF
    header = file.read(5)
    file.seek(0)  # Reset pointer after reading header
    if header[:4] != b'%PDF':
        return jsonify({'error': 'File content is not a valid PDF. Upload rejected.'}), 400

    # ── SECURITY LAYER 3: Max File Size Restriction (5MB) ──
    file.seek(0, os.SEEK_END)
    file_length = file.tell()
    if file_length > 5 * 1024 * 1024:
        return jsonify({'error': 'File size exceeds the 5MB limit'}), 400
    file.seek(0)  # Reset pointer after size check

    # ── Cleanup: Delete old resume file from disk ──
    old_content = SiteContent.query.filter_by(key='resume_file').first()
    if old_content and old_content.value:
        old_path = os.path.join(app.root_path, old_content.value.lstrip('/'))
        if os.path.exists(old_path):
            try:
                os.remove(old_path)
            except Exception as e:
                print(f"Error deleting old resume: {e}")

    # ── Save new file (timestamped on disk to avoid collisions) ──
    filename = secure_filename(f"resume_{int(datetime.utcnow().timestamp())}.pdf")
    save_path = os.path.join(app.root_path, app.config['RESUME_UPLOAD_FOLDER'], filename)
    
    # Final path containment check: ensure resolved path is within the allowed directory
    allowed_dir = os.path.realpath(os.path.join(app.root_path, app.config['RESUME_UPLOAD_FOLDER']))
    resolved_path = os.path.realpath(save_path)
    if not resolved_path.startswith(allowed_dir):
        return jsonify({'error': 'Path traversal attempt blocked'}), 400
    
    file.save(resolved_path)
    
    resume_url = f"/static/uploads/resume/{filename}"
    
    # Save file path in DB
    if old_content:
        old_content.value = resume_url
    else:
        new_content = SiteContent(key='resume_file', value=resume_url)
        db.session.add(new_content)
    
    # Save original filename for download naming
    name_entry = SiteContent.query.filter_by(key='resume_original_name').first()
    if name_entry:
        name_entry.value = sanitized_original
    else:
        name_entry = SiteContent(key='resume_original_name', value=sanitized_original)
        db.session.add(name_entry)
        
    db.session.commit()
    return jsonify({'success': True, 'url': resume_url, 'original_name': sanitized_original})


# ==================== ADMIN ROUTES ====================

# ── Lightweight In-Memory Rate Limiter (No external dependency) ──
class LoginRateLimiter:
    """Track login attempts per IP. Max 5 attempts per 60-second window."""
    def __init__(self, max_attempts=5, window_seconds=60):
        self.max_attempts = max_attempts
        self.window = window_seconds
        self._attempts = {}  # { ip: [timestamp1, timestamp2, ...] }

    def is_rate_limited(self, ip):
        now = time.time()
        # Prune expired timestamps
        if ip in self._attempts:
            self._attempts[ip] = [t for t in self._attempts[ip] if now - t < self.window]
        else:
            self._attempts[ip] = []
        return len(self._attempts[ip]) >= self.max_attempts

    def record_attempt(self, ip):
        now = time.time()
        if ip not in self._attempts:
            self._attempts[ip] = []
        self._attempts[ip].append(now)

    def remaining_cooldown(self, ip):
        if not self._attempts.get(ip):
            return 0
        oldest = self._attempts[ip][0]
        return max(0, int(self.window - (time.time() - oldest)))

login_limiter = LoginRateLimiter(max_attempts=5, window_seconds=60)


@app.route('/secure-access-gateway-sakshi/login', methods=['GET', 'POST'])
def admin_login():
    """Admin login — Rate limited to 5 attempts/min per IP"""
    if request.method == 'POST':
        client_ip = request.remote_addr

        # ── Rate Limit Check ──
        if login_limiter.is_rate_limited(client_ip):
            cooldown = login_limiter.remaining_cooldown(client_ip)
            return render_template(
                'admin/login.html',
                error=f'Too many login attempts. Please wait {cooldown} seconds before trying again.'
            ), 429

        # Record this attempt BEFORE checking credentials
        login_limiter.record_attempt(client_ip)

        username = request.form.get('username')
        password = request.form.get('password')
        admin = Admin.query.filter_by(username=username).first()
        
        if admin and admin.check_password(password):
            session['admin_id'] = admin.id
            session['admin_username'] = admin.username
            session['csrf_token'] = secrets.token_hex(32)  # Generate CSRF token
            return redirect(url_for('admin_dashboard'))
        else:
            return render_template('admin/login.html', error='Invalid credentials')
    
    return render_template('admin/login.html')


@app.route('/secure-access-gateway-sakshi/logout')
def admin_logout():
    """Admin logout"""
    session.clear()
    return redirect(url_for('admin_login'))


@app.route('/secure-access-gateway-sakshi/dashboard')
@login_required
def admin_dashboard():
    """Admin dashboard"""
    projects_count = Project.query.count()
    skills_count = Skill.query.count()
    experience_count = Experience.query.count()
    
    # Check Database Connection Health
    try:
        db.session.execute(text('SELECT 1'))
        db_status = True
    except Exception as e:
        print(f"DB Health Check Error: {e}")
        db_status = False
        
    return render_template('admin/dashboard.html', 
                         projects_count=projects_count,
                         skills_count=skills_count,
                         experience_count=experience_count,
                         db_status=db_status)


@app.route('/secure-access-gateway-sakshi/projects')
@login_required
def admin_projects():
    """Manage projects"""
    projects = Project.query.all()
    return render_template('admin/projects.html', projects=projects)


@app.route('/secure-access-gateway-sakshi/skills')
@login_required
def admin_skills():
    """Manage skills"""
    skills = Skill.query.all()
    return render_template('admin/skills.html', skills=skills)


@app.route('/secure-access-gateway-sakshi/experience')
@login_required
def admin_experience():
    """Manage work experience only"""
    experience = Experience.query.filter_by(type='work').all()
    return render_template('admin/experience.html', experience=experience)


@app.route('/secure-access-gateway-sakshi/education')
@login_required
def admin_education():
    """Manage education entries"""
    entries = Education.query.order_by(Education.start_date.desc()).all()
    return render_template('admin/education.html', entries=entries)


@app.route('/secure-access-gateway-sakshi/home')
@login_required
def admin_home():
    """Manage hero section and branding settings"""
    content_items = SiteContent.query.all()
    content = {item.key: item.value for item in content_items}
    return render_template('admin/home_settings.html', content=content)


@app.route('/secure-access-gateway-sakshi/about')
@login_required
def admin_about():
    """Manage about section title and cards"""
    content_items = SiteContent.query.all()
    content = {item.key: item.value for item in content_items}
    cards = AboutCard.query.all()
    return render_template('admin/about.html', content=content, cards=cards)


@app.route('/secure-access-gateway-sakshi/settings')
@login_required
def admin_settings():
    """Manage site visibility settings"""
    content_items = SiteContent.query.all()
    content = {item.key: item.value for item in content_items}
    return render_template('admin/settings.html', content=content)


@app.route('/secure-access-gateway-sakshi/contact')
@login_required
def admin_contact():
    """Contact management page"""
    contact = Contact.query.first()
    return render_template('admin/contact.html', contact=contact)


@app.route('/secure-access-gateway-sakshi/messages')
@login_required
def admin_messages():
    """View received messages"""
    messages = Message.query.order_by(Message.created_at.desc()).all()
    return render_template('admin/messages.html', messages=messages)


@app.route('/api/admin/messages/<int:message_id>', methods=['DELETE'])
@api_login_required
def delete_message(message_id):
    """Delete a message"""
    message = Message.query.get_or_404(message_id)
    db.session.delete(message)
    db.session.commit()
    return '', 204


# ==================== ERROR HANDLERS ====================

@app.errorhandler(404)
def not_found(e):
    return jsonify({'error': 'Not found'}), 404


@app.errorhandler(500)
def server_error(e):
    return jsonify({'error': 'Server error'}), 500




# ==================== INITIALIZATION ====================

def init_db():
    """Initialize database with default data"""
    with app.app_context():
        db.create_all()
        
        # Create default admin if not exists
        if Admin.query.first() is None:
            admin = Admin(username='sakshi_admin_2002')
            admin.set_password('S@kshi#Vishal$1031!')
            db.session.add(admin)
            db.session.commit()
            print("🚀 Default admin created (username: sakshi_admin_2002)")
        
        # Add sample content
        if SiteContent.query.first() is None:
            sample_content = [
                SiteContent(key='hello_text', value='Hi, I\'m Vishal'),
                SiteContent(key='hello_subtitle', value='Full Stack Developer | UI/UX Designer'),
                SiteContent(key='about_title', value='About Me'),
                SiteContent(key='about_description', value='I\'m a passionate developer crafting beautiful and functional digital experiences.'),
            ]
            db.session.add_all(sample_content)
            db.session.commit()
            print("✓ Default content created")
        
        # Add default contact
        if Contact.query.first() is None:
            default_contact = Contact(
                email='sakshi@example.com',
                linkedin_url='https://linkedin.com/in/sakshi',
                github_url='https://github.com/sakshi',
                location='New Delhi, India',
                tagline='Building digital experiences that matter.'
            )
            db.session.add(default_contact)
            db.session.commit()
            print("✓ Default contact created")


if __name__ == '__main__':
    init_db()
    # Debug mode is explicitly turned OFF if IS_PRODUCTION is True
    run_debug = not IS_PRODUCTION
    app.run(debug=run_debug, port=5000)
