"""
Sample Data for Portfolio Database
Run this file to populate the database with sample projects, skills, and experience
"""

from app import app, db, Project, Skill, Experience, SiteContent

# Sample projects
SAMPLE_PROJECTS = [
    {
        'title': 'E-Commerce Platform',
        'description': 'A full-stack e-commerce platform built with React and Node.js. Features include product catalog, shopping cart, user authentication, payment integration, and admin dashboard.',
        'category': 'Web',
        'technologies': 'React, Node.js, MongoDB, Stripe, Redux',
        'url': 'https://ecommerce-demo.com',
        'github': 'https://github.com/yourname/ecommerce',
        'featured': True
    },
    {
        'title': 'Task Management App',
        'description': 'A real-time task management application with drag-and-drop functionality, team collaboration features, and comprehensive analytics dashboard.',
        'category': 'Web',
        'technologies': 'Vue.js, Firebase, Vuex, Material Design',
        'url': 'https://taskapp-demo.com',
        'github': 'https://github.com/yourname/task-app',
        'featured': True
    },
    {
        'title': 'Mobile Fitness Tracker',
        'description': 'Native mobile application for tracking fitness activities. Includes workout planning, progress tracking, social features, and integration with wearables.',
        'category': 'Mobile',
        'technologies': 'React Native, Firebase, Expo, Redux Saga',
        'url': 'https://play.google.com/store/apps/details?id=com.fitness',
        'github': 'https://github.com/yourname/fitness-tracker',
        'featured': True
    },
    {
        'title': 'AI Chat Assistant',
        'description': 'An intelligent chatbot powered by AI/ML. Features natural language processing, multi-language support, and integration with various APIs.',
        'category': 'Web',
        'technologies': 'Python, TensorFlow, FastAPI, React, WebSocket',
        'url': 'https://chatbot-demo.com',
        'github': 'https://github.com/yourname/chat-bot',
        'featured': False
    },
    {
        'title': 'Data Visualization Dashboard',
        'description': 'Interactive dashboard for visualizing complex data with real-time updates. Includes multiple chart types, filters, and export functionality.',
        'category': 'Web',
        'technologies': 'D3.js, React, Express, PostgreSQL',
        'url': 'https://dataviz-demo.com',
        'github': 'https://github.com/yourname/dashboard',
        'featured': False
    },
    {
        'title': 'Design System UI Kit',
        'description': 'Comprehensive design system with reusable components, typography scale, and color palette. Includes Figma design files and React component library.',
        'category': 'Design',
        'technologies': 'React, Storybook, CSS-in-JS, Figma',
        'url': 'https://design-system-demo.com',
        'github': 'https://github.com/yourname/ui-kit',
        'featured': False
    }
]

# Sample skills
SAMPLE_SKILLS = [
    # Frontend
    {'name': 'React', 'category': 'Frontend', 'proficiency': 95, 'icon': 'fab fa-react'},
    {'name': 'Vue.js', 'category': 'Frontend', 'proficiency': 85, 'icon': 'fab fa-vuejs'},
    {'name': 'JavaScript', 'category': 'Frontend', 'proficiency': 96, 'icon': 'fab fa-js-square'},
    {'name': 'TypeScript', 'category': 'Frontend', 'proficiency': 88, 'icon': 'fab fa-js-square'},
    {'name': 'CSS3', 'category': 'Frontend', 'proficiency': 92, 'icon': '🎨'},
    {'name': 'GSAP', 'category': 'Frontend', 'proficiency': 90, 'icon': '✨'},
    {'name': 'Tailwind CSS', 'category': 'Frontend', 'proficiency': 90, 'icon': '🌊'},
    
    # Backend
    {'name': 'Node.js', 'category': 'Backend', 'proficiency': 92, 'icon': 'fab fa-node-js'},
    {'name': 'Python', 'category': 'Backend', 'proficiency': 88, 'icon': 'fab fa-python'},
    {'name': 'Flask', 'category': 'Backend', 'proficiency': 85, 'icon': '🍶'},
    {'name': 'Express.js', 'category': 'Backend', 'proficiency': 90, 'icon': '⚡'},
    {'name': 'RESTful APIs', 'category': 'Backend', 'proficiency': 92, 'icon': '🔌'},
    {'name': 'GraphQL', 'category': 'Backend', 'proficiency': 75, 'icon': '🔷'},
    
    # Database
    {'name': 'MongoDB', 'category': 'Database', 'proficiency': 88, 'icon': 'fab fa-leaf'},
    {'name': 'PostgreSQL', 'category': 'Database', 'proficiency': 85, 'icon': '🐘'},
    {'name': 'Firebase', 'category': 'Database', 'proficiency': 82, 'icon': '🔥'},
    {'name': 'SQL', 'category': 'Database', 'proficiency': 90, 'icon': '💾'},
    
    # Tools
    {'name': 'Git', 'category': 'Tools', 'proficiency': 95, 'icon': 'fab fa-git-alt'},
    {'name': 'Docker', 'category': 'Tools', 'proficiency': 80, 'icon': 'fab fa-docker'},
    {'name': 'Figma', 'category': 'Tools', 'proficiency': 88, 'icon': '🎨'},
    {'name': 'VS Code', 'category': 'Tools', 'proficiency': 94, 'icon': '💻'},
    {'name': 'Webpack', 'category': 'Tools', 'proficiency': 82, 'icon': '📦'},
]

# Sample experience
SAMPLE_EXPERIENCE = [
    # Work Experience
    {
        'title': 'Senior Full Stack Developer',
        'company': 'Tech Innovations Inc.',
        'start_date': '2021-06',
        'end_date': None,  # Current
        'location': 'San Francisco, CA',
        'description': 'Led development of multiple full-stack projects, mentored junior developers, and implemented best practices. Increased app performance by 40%.',
        'type': 'work'
    },
    {
        'title': 'Full Stack Developer',
        'company': 'Digital Solutions Ltd.',
        'start_date': '2019-03',
        'end_date': '2021-05',
        'location': 'New York, NY',
        'description': 'Developed and maintained REST APIs and React frontends. Collaborated with design and product teams.',
        'type': 'work'
    },
    {
        'title': 'Junior Developer',
        'company': 'StartUp Hub',
        'start_date': '2018-01',
        'end_date': '2019-02',
        'location': 'Austin, TX',
        'description': 'Started journey with basic web development projects. Worked with React and Node.js stack.',
        'type': 'work'
    },
    
    # Education
    {
        'title': 'B.S. in Computer Science',
        'company': 'University of Technology',
        'start_date': '2014-09',
        'end_date': '2018-05',
        'location': 'Boston, MA',
        'description': 'Graduated with honors. GPA: 3.8/4.0. Focused on full-stack web development and software engineering.',
        'type': 'education'
    },
    {
        'title': 'Full Stack Web Development Bootcamp',
        'company': 'Code Academy Pro',
        'start_date': '2017-06',
        'end_date': '2017-12',
        'location': 'Online',
        'description': 'Completed intensive 6-month bootcamp. Built 10+ projects with React, Node.js, and MongoDB.',
        'type': 'education'
    },
]

def populate_database():
    """Populate the database with sample data"""
    
    with app.app_context():
        # Clear existing data (optional)
        print("Creating table structures...")
        db.create_all()
        
        # Add projects
        print("Adding sample projects...")
        for project_data in SAMPLE_PROJECTS:
            existing = Project.query.filter_by(title=project_data['title']).first()
            if not existing:
                project = Project(
                    title=project_data['title'],
                    description=project_data['description'],
                    category=project_data['category'],
                    technologies=project_data['technologies'],
                    url=project_data.get('url'),
                    github=project_data.get('github'),
                    featured=project_data.get('featured', False)
                )
                db.session.add(project)
                print(f"  ✓ Added: {project_data['title']}")
        
        # Add skills
        print("Adding sample skills...")
        for skill_data in SAMPLE_SKILLS:
            existing = Skill.query.filter_by(name=skill_data['name']).first()
            if not existing:
                skill = Skill(
                    name=skill_data['name'],
                    category=skill_data['category'],
                    proficiency=skill_data['proficiency'],
                    icon=skill_data.get('icon')
                )
                db.session.add(skill)
                print(f"  ✓ Added: {skill_data['name']}")
        
        # Add experience
        print("Adding sample experience...")
        for exp_data in SAMPLE_EXPERIENCE:
            existing = Experience.query.filter_by(
                title=exp_data['title'],
                company=exp_data['company']
            ).first()
            if not existing:
                experience = Experience(
                    title=exp_data['title'],
                    company=exp_data['company'],
                    start_date=exp_data['start_date'],
                    end_date=exp_data['end_date'],
                    location=exp_data['location'],
                    description=exp_data['description'],
                    type=exp_data['type']
                )
                db.session.add(experience)
                print(f"  ✓ Added: {exp_data['title']} at {exp_data['company']}")
        
        # Commit all changes
        db.session.commit()
        print("\n✓ Sample data loaded successfully!")
        print(f"  - Projects: {Project.query.count()}")
        print(f"  - Skills: {Skill.query.count()}")
        print(f"  - Experience: {Experience.query.count()}")

if __name__ == '__main__':
    populate_database()
