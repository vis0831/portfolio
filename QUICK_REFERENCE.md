# Quick Reference Guide

## 🚀 Quick Commands

### Start Backend
```bash
cd backend
venv\Scripts\activate          # Windows
source venv/bin/activate       # macOS/Linux

python app.py
```

### Start Frontend
```bash
cd frontend
python -m http.server 8000    # Python 3
```

### URLs
- Portfolio: `http://localhost:8000`
- Admin: `http://localhost:5000/admin/login`
- API: `http://localhost:5000/api`

---

## 🔑 Default Credentials
- **Username**: admin
- **Password**: admin@1234

⚠️ **Change these immediately!**

---

## 📁 Project Structure

```
portfolio/
├── backend/                    # Flask API
│   ├── app.py                 # Main app
│   ├── requirements.txt       # Dependencies
│   ├── portfolio.db          # Database
│   └── templates/admin/      # Admin pages
│
├── frontend/                  # Website
│   ├── index.html            # Main page
│   ├── css/                  # Styles
│   ├── js/                   # Scripts
│   └── assets/               # Images
│
├── README.md                 # Full docs
├── QUICKSTART.md            # Setup guide
├── DEPLOYMENT.md            # Deploy guide
└── DOCUMENTATION.md         # Full reference
```

---

## 🎨 Customization Quick Links

### Change Theme Color
File: `frontend/css/main.css` (Line 8)
```css
--primary: #667eea;  /* Change this */
```

### Change Hero Text
File: `backend/app.py` (Line ~450)
```python
'hello_text': 'Hi, I\'m Your Name'
```

### Change Contact Email
File: `frontend/index.html` (Search: "mailto:")
```html
<a href="mailto:your.email@example.com">
```

### Add Social Links
File: `frontend/index.html` (Search: "contact-methods")
```html
<a href="https://twitter.com/yourname" target="_blank">
```

---

## 📋 API Endpoints Quick Ref

### Public
```
GET /api/projects               # All projects
GET /api/projects/<id>          # Single project
GET /api/skills                 # All skills
GET /api/experience             # Timeline
GET /api/content                # Dynamic content
```

### Admin (Auth required)
```
POST /api/admin/projects        # Create project
PUT /api/admin/projects/1       # Update
DELETE /api/admin/projects/1    # Delete

POST /api/admin/skills          # Create skill
PUT /api/admin/skills/1         # Update
DELETE /api/admin/skills/1      # Delete
```

---

## 🔧 Common Tasks

### Add a Project
1. Go to `http://localhost:5000/admin/login`
2. Click "Manage Projects"
3. Click "Add New Project"
4. Fill form and save

### Add a Skill
1. Login to admin
2. Click "Manage Skills"
3. Select category and fill details
4. Save

### Add Experience
1. Login to admin
2. Click "Manage Experience"
3. Choose "Work" or "Education"
4. Fill details and save

### Change Password
1. Update database directly or
2. Modify in `backend/app.py` and restart

### Load Sample Data
```bash
cd backend
python sample_data.py
```

---

## 🛠️ Troubleshooting Quick Fixes

### Backend won't start
```bash
# Ensure virtual environment is active
source venv/bin/activate    # or venv\Scripts\activate
python app.py
```

### CORS errors
Update `API_BASE` in `frontend/js/utils.js`:
```javascript
const API_BASE = 'http://localhost:5000/api';
```

### Database issues
```bash
# Delete and recreate
rm portfolio.db
python app.py
```

### Port conflicts
```python
# In backend/app.py, change port:
app.run(debug=True, port=5001)
```

---

## 📝 File Location Quick Ref

| Task | File |
|------|------|
| Change colors | `frontend/css/main.css` |
| Change fonts | `frontend/css/main.css` |
| Add animations | `frontend/js/animations.js` |
| Add business logic | `backend/app.py` |
| Edit templates | `backend/templates/admin/` |
| Change API config | `frontend/js/utils.js` |
| Add sample data | `backend/sample_data.py` |

---

## 🚀 Deployment Quick Steps

### Heroku
```bash
heroku login
heroku create app-name
git push heroku main
heroku run python -c "from app import app, db; db.create_all()"
```

### DigitalOcean
```bash
ssh root@ip
# Follow DEPLOYMENT.md for full steps
```

### Local Testing
```bash
python app.py      # Backend
python -m http.server 8000  # Frontend
```

---

## 📊 Important Files Modified

| File | Purpose | Edit For |
|------|---------|----------|
| `app.py` | Main backend | API routes, models |
| `index.html` | Structure | HTML content, structure |
| `main.css` | Styling | Themes, colors |
| `main.js` | Logic | Feature code |
| `animations.js` | Animations | Animation effects |
| `utils.js` | Utilities | API base URL |

---

## 🔒 Security Checklist

- [ ] Changed default admin password
- [ ] Generated new SECRET_KEY
- [ ] Set FLASK_DEBUG = False (production)
- [ ] Updated database credentials
- [ ] Configured CORS for production
- [ ] Set up HTTPS/SSL
- [ ] Reviewed database backups
- [ ] Tested all inputs validation

---

## ⚡ Performance Checklist

- [ ] Optimized all images (<200KB)
- [ ] Minified CSS and JS (production)
- [ ] Enabled gzip compression
- [ ] Tested page load time
- [ ] Configured caching headers
- [ ] Checked mobile performance
- [ ] Verified SEO settings
- [ ] Tested on slow 3G

---

## 📱 Testing Checklist

- [ ] Tested on Chrome, Firefox, Safari
- [ ] Tested on iPhone, Android
- [ ] Tested dark/light mode
- [ ] Tested all forms
- [ ] Tested admin panel
- [ ] Checked all links
- [ ] Tested keyboard navigation
- [ ] Verified accessibility

---

## 🎓 Learning Resources

- [Flask Docs](https://flask.palletsprojects.com/)
- [GSAP Docs](https://gsap.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS-Tricks](https://css-tricks.com/)

---

## 💡 Pro Tips

1. **Use browser DevTools** - Debug animations and layout
2. **Test on mobile early** - Optimize for small screens
3. **Monitor performance** - Use Lighthouse
4. **Backup regularly** - Never lose your data
5. **Version control** - Use Git for all changes
6. **Comment code** - Help future you understand
7. **Test thoroughly** - Catch bugs before users do
8. **Keep it simple** - Maintainability is key

---

## 📞 Support

If something doesn't work:
1. Check browser console (F12)
2. Check terminal output
3. Review troubleshooting section
4. Check documentation files
5. Look for similar issues online

---

## 🎉 You're All Set!

Everything is configured and ready to use!

**Next Steps:**
1. ✅ Start backend and frontend
2. ✅ Add your projects and skills
3. ✅ Customize colors and content
4. ✅ Test thoroughly
5. ✅ Deploy to the world

---

**Happy Building! 🚀**
