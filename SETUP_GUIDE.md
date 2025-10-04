# 🚀 Portfolio Website - Complete Setup Guide

## 📍 Current Status

**Your portfolio is ALREADY RUNNING!**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8001/api

---

## 🎯 Quick Access

1. **View your portfolio**: Open http://localhost:3000 in your browser
2. **Test dark mode**: Click the sun/moon icon in the header
3. **View project details**: Click on any project card
4. **Navigate sections**: Use the navigation menu or scroll

---

## 📂 Important Files to Customize

### 1. **Personal Data** (`/app/frontend/src/mock/data.js`)
This file contains ALL your information:
- Personal info (name, email, phone, etc.)
- Skills and technologies
- Work experience
- Projects
- Education

**To update**: Edit this file with your actual data

### 2. **Project Images**
Current project images are stored in the mock data. To use your own:
- Upload images to a hosting service (Imgur, Cloudinary, etc.)
- Update the image URLs in `/app/frontend/src/mock/data.js`

### 3. **CV Download**
Update the CV URL in `/app/frontend/src/mock/data.js`:
```javascript
cvUrl: "/assets/Qays_Alsary_CV.pdf"
```

---

## 🛠️ How to Run (If Stopped)

### Frontend
```bash
cd /app/frontend
yarn start
```

### Backend
```bash
cd /app/backend
python server.py
```

### Or Use Supervisor (Recommended)
```bash
sudo supervisorctl restart frontend
sudo supervisorctl restart backend
```

---

## 📝 Key Features

### ✅ Implemented
- [x] Dark/Light mode toggle
- [x] Responsive design (mobile, tablet, desktop)
- [x] Smooth animations
- [x] Project detail pages
- [x] Contact form (frontend only)
- [x] Professional layout
- [x] All CV sections

### 🔄 Ready for Integration
- [ ] Backend API for contact form
- [ ] Database storage
- [ ] Email notifications
- [ ] Admin panel

---

## 🎨 Customization Guide

### Change Colors
Edit `/app/frontend/src/index.css` and update the CSS variables:
```css
:root {
  --primary: 0 0% 9%;
  --secondary: 0 0% 96.1%;
  /* etc. */
}
```

### Add New Sections
1. Create component in `/app/frontend/src/components/`
2. Import in `/app/frontend/src/pages/Home.jsx`
3. Add to navigation in `/app/frontend/src/components/Header.jsx`

### Modify Projects
Edit `/app/frontend/src/mock/data.js`:
```javascript
export const projects = [
  {
    id: "unique-id",
    title: "Project Name",
    category: "Mobile App",
    // ... rest of fields
  }
];
```

---

## 📱 Testing

### Desktop
- Open http://localhost:3000
- Test all navigation links
- Click on projects
- Toggle dark/light mode
- Test contact form

### Mobile
- Resize browser window
- Test hamburger menu
- Check responsive layouts

---

## 🐛 Troubleshooting

### Frontend Not Loading?
```bash
# Check if frontend is running
sudo supervisorctl status frontend

# Restart if needed
sudo supervisorctl restart frontend

# Check logs
tail -f /var/log/supervisor/frontend.err.log
```

### Backend Issues?
```bash
# Check status
sudo supervisorctl status backend

# Restart
sudo supervisorctl restart backend

# Check logs
tail -f /var/log/supervisor/backend.err.log
```

### Port Already in Use?
```bash
# Frontend (port 3000)
lsof -ti:3000 | xargs kill -9

# Backend (port 8001)
lsof -ti:8001 | xargs kill -9

# Then restart services
sudo supervisorctl restart all
```

---

## 📦 Dependencies

### Frontend (already installed)
- React 19
- React Router v7
- Tailwind CSS
- shadcn/ui components
- Lucide React (icons)
- Axios

### Backend (already installed)
- FastAPI
- Motor (MongoDB async driver)
- Pydantic
- Python-dotenv

---

## 🔧 Project Routes

### Frontend Routes
- `/` - Home page (all sections)
- `/project/:projectId` - Individual project details
  - `/project/shella-food-delivery`
  - `/project/car-x`
  - `/project/kinda-kids`

### Backend API Routes
- `GET /api/` - Health check
- `POST /api/status` - Create status check
- `GET /api/status` - Get all status checks

---

## 💾 Data Structure

All your data is in `/app/frontend/src/mock/data.js`:

```javascript
// Personal Information
export const personalInfo = { ... }

// Skills by Category
export const skills = { ... }

// Work Experience
export const experience = [ ... ]

// Projects with Details
export const projects = [ ... ]

// Education
export const education = { ... }

// Teaching Roles
export const teaching = [ ... ]
```

---

## 🎯 Next Steps

1. **Customize Content**
   - Update `/app/frontend/src/mock/data.js` with your actual data
   - Replace placeholder images with your own

2. **Add Your CV**
   - Place your CV PDF in `/app/frontend/public/assets/`
   - Update the path in data.js

3. **Test Everything**
   - Browse through all sections
   - Test on different devices
   - Verify all links work

4. **Deploy** (Optional)
   - Export as static site
   - Deploy to Vercel, Netlify, or similar
   - Connect custom domain

---

## 📞 Support

If you need to modify anything:
1. Update the data in `/app/frontend/src/mock/data.js`
2. Modify components in `/app/frontend/src/components/`
3. Add new pages in `/app/frontend/src/pages/`

**The app uses hot reload**, so changes appear automatically!

---

## 🌟 Features Highlights

- **Modern Design**: Clean, professional look
- **Theme Toggle**: Dark and light modes
- **Responsive**: Works on all devices
- **Fast**: Optimized performance
- **Accessible**: Keyboard navigation support
- **SEO Ready**: Proper HTML structure

---

Enjoy your new portfolio! 🎉
