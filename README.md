# 🚀 CyCo DeOp - Airport Deicing Operations Management

A modern, mobile-responsive web application for managing airport deicing operations, built with React, TypeScript, and Vite.

![CyCo DeOp](https://img.shields.io/badge/CyCo-DeOp-orange?style=for-the-badge)

## ✨ Features

- **📊 Real-time Dashboard**: Live overview of all truck teams and assignments
- **✅ Morning Check-In**: Digital attendance system with Present/Late/Absent tracking
- **🤖 Smart Auto-Assignment**: Automatically assign certified workers to trucks based on:
  - Worker certifications (Driver/Sprayer/Both)
  - Seniority levels
  - Spot availability
- **📍 Pad Management**: 
  - Pad 33: Z1, Z3, V1, V3, U1, U3, T1, T3, S1, S3 (truck spots)
  - Pad 6 South: Additional spots
  - Real-time spot availability toggle
- **⭐ Worker Scoring System**: Track worker performance with:
  - Performance scores (0-100)
  - Total/Completed shifts
  - Late count tracking
  - Average ratings
- **📄 Reports & Export**: Generate CSV reports for daily operations
- **🎨 Modern UI**: macOS-style design with glass morphism effects

## 🚀 Deployment to Netlify

### Option 1: Connect to GitHub (Recommended)

1. **Create a GitHub Repository**:
   - Go to [GitHub](https://github.com)
   - Click "New repository"
   - Name it `cyco-deop` or similar
   - Don't initialize with README (we have one)

2. **Push Your Code**:
   ```bash
   cd deicing-app
   git init
   git add .
   git commit -m "Initial commit: CyCo DeOp app"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

3. **Connect to Netlify**:
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Select GitHub and choose your repository
   - Configure:
     - **Build command**: `npm run build`
     - **Publish directory**: `dist`
   - Click "Deploy"

### Option 2: Manual Drag & Drop

1. **Build the app**:
   ```bash
   npm run build
   ```

2. **Deploy to Netlify**:
   - Go to [Netlify Drop](https://app.netlify.com/drop)
   - Drag and drop the `dist` folder
   - Your site will be deployed instantly

### Option 3: Netlify CLI

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Login and Deploy**:
   ```bash
   netlify login
   cd deicing-app
   netlify deploy --prod --dir=dist
   ```

## 🛠️ Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Setup
```bash
cd deicing-app
npm install
```

### Development Server
```bash
npm run dev
```
Open http://localhost:3000

### Build for Production
```bash
npm run build
```

## 📱 Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: CSS with CSS Variables
- **State Management**: React Context API
- **Deployment**: Netlify

## 📋 App Structure

```
deicing-app/
├── src/
│   ├── components/     # React components
│   ├── context/       # State management
│   ├── data/          # Mock data
│   ├── types/         # TypeScript interfaces
│   ├── styles/        # CSS styles
│   ├── App.tsx        # Main app component
│   └── main.tsx       # Entry point
├── dist/              # Production build
├── package.json
└── vite.config.ts
```

## 🎯 Usage Workflow

1. **Morning Start**: Supervisors open the app
2. **Check-In**: Mark workers as Present/Late/Absent
3. **Pad Setup**: Verify/adjust pad spot availability
4. **Auto-Assign**: Generate truck teams automatically
5. **Monitor**: Track operations on dashboard
6. **End Day**: Export reports for records

## 📄 License

MIT License - Feel free to use and modify!

## 🤝 Support

For issues or questions, please create an issue in the repository.

---

**Built with ❤️ for Airport Deicing Operations**
