# Quick Start Guide

## For Windows Users

### Step 1: Quick Setup
```bash
# Double-click setup.bat
# Or run from command prompt:
setup.bat
```

This will:
- Create a Python virtual environment
- Install all dependencies
- Initialize the database
- Create necessary folders

### Step 2: Start Backend
```bash
cd backend
venv\Scripts\activate
python app.py
```

You should see:
```
✓ Default admin created (username: admin, password: admin@1234)
✓ Default content created
 * Running on http://127.0.0.1:5000
```

### Step 3: Start Frontend (New Terminal)
```bash
cd frontend
python -m http.server 8000
```

### Step 4: Open in Browser
- **Portfolio**: http://localhost:8000
- **Admin Panel**: http://localhost:5000/admin/login

---

## For macOS/Linux Users

### Step 1: Make Setup Script Executable
```bash
chmod +x setup.sh
./setup.sh
```

### Step 2: Start Backend
```bash
cd backend
source venv/bin/activate
python3 app.py
```

### Step 3: Start Frontend (New Terminal)
```bash
cd frontend
python3 -m http.server 8000
```

### Step 4: Open in Browser
- **Portfolio**: http://localhost:8000
- **Admin Panel**: http://localhost:5000/admin/login

---

## Manual Setup (If scripts don't work)

### Backend Setup
```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv

# Activate (Windows)
venv\Scripts\activate
# Or activate (macOS/Linux)
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Run
python app.py
```

### Frontend Setup
```bash
# Navigate to frontend
cd frontend

# Start server (Python 3)
python -m http.server 8000

# Or use Node.js if you have it
npx http-server
```

---

## First Login

1. Go to: http://localhost:5000/admin/login
2. Username: `admin`
3. Password: `admin@1234`

**⚠️ IMPORTANT**: Change this password immediately in the admin panel!

---

## Adding Your First Project

1. Login to Admin Panel
2. Click "Manage Projects" or "Add New Project"
3. Fill in:
   - **Title**: Your project name
   - **Description**: What the project does
   - **Category**: Web, Mobile, Design, etc.
   - **Technologies**: React, Node.js, etc. (comma-separated)
   - **Image URL**: Link to project screenshot
   - **Project URL**: Live demo link (optional)
   - **GitHub URL**: Repository link (optional)
   - **Featured**: Check if you want it highlighted
4. Click "Save Project"

The project will appear on your portfolio immediately!

---

## Adding Skills

1. Go to Admin Panel → Manage Skills
2. Click "Add New Skill"
3. Fill in:
   - **Skill Name**: e.g., "React", "Python"
   - **Category**: Frontend, Backend, Database, Tools, Other
   - **Proficiency**: 0-100 (e.g., 90 for expert level)
   - **Icon**: Font Awesome class (e.g., "fab fa-react") or emoji (e.g., "⚛️")
4. Save

---

## Adding Experience

1. Go to Admin Panel → Manage Experience
2. Click "Add Work Experience" or "Add Education"
3. Fill in:
   - **Title/Degree**: Job title or degree name
   - **Company/School**: Company or school name
   - **Start Date**: When you started
   - **End Date**: When you ended (leave empty for current)
   - **Location**: City, Country (optional)
   - **Description**: Details about your role
4. Save

---

## Customizing Your Portfolio

### Edit Hero Text
1. Admin Panel → Navigate to any page
2. The "Hi, I'm Vishal" text updates dynamically
3. To edit: Edit projects, skills to update what shows

### Change Colors
Edit `frontend/css/main.css`:
```css
:root {
    --primary: #667eea;        /* Change main color */
    --secondary: #764ba2;      /* Change secondary */
}
```

### Update Social Links
Edit `frontend/index.html`:
```html
<a href="https://twitter.com/yourname" target="_blank">
```

### Edit Contact Email
Find in `frontend/index.html`:
```html
<a href="mailto:your.email@example.com">
```

---

## Troubleshooting

### ❌ Port 5000 already in use
```bash
# Change port in backend/app.py
if __name__ == '__main__':
    app.run(debug=True, port=5001)  # Change to 5001
```

### ❌ Port 8000 already in use
```bash
# Use different port
python -m http.server 8001
```

### ❌ Python not found
- Check Python is installed: `python --version`
- Add Python to PATH (Windows)
- Use `python3` instead of `python` (macOS/Linux)

### ❌ Module not found errors
```bash
# Ensure virtual environment is activated
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate

# Then install packages
pip install -r requirements.txt
```

### ❌ CORS errors on frontend
- Ensure backend is running on http://localhost:5000
- Check `API_BASE` in `frontend/js/utils.js`:
  ```javascript
  const API_BASE = 'http://localhost:5000/api';
  ```

### ❌ Database errors
- Delete `backend/portfolio.db`
- Run `python app.py` again to recreate

---

## Next Steps

1. **Customize Design**
   - Edit colors in CSS
   - Update logo
   - Add your profile picture

2. **Add Content**
   - Add your projects
   - List your skills
   - Add your experience

3. **Deploy**
   - Push code to GitHub
   - Deploy to Heroku, Vercel, or your server
   - Set up custom domain

4. **Optimization**
   - Upload optimized images
   - Enable caching
   - Use CDN for assets
   - Monitor performance

---

## Need Help?

Check the main README.md for:
- Detailed customization guide
- Deployment instructions
- API documentation
- Security best practices
- Troubleshooting guide

---

**Happy coding! 🚀**
