# Zuno Medical Assistant Robot UI

A complete, responsive, hospital-grade web interface for the Zuno medical assistant robot. Built with React and Tailwind CSS, designed for patient interaction, health monitoring, token generation, voice-assisted tasks, and report delivery.

## 🎯 Purpose

This UI is designed for:
- On-screen interaction with patients in clinics or hospital wards
- Displaying vitals and generating health summaries
- Allowing voice or manual commands
- Issuing department-specific tokens
- Displaying alerts, QR codes, and reports

## 🖥️ Features

### ✅ Header (Fixed Top)
- Zuno logo and robot icon
- Real-time date and time display
- Token summary and patient status badge
- Dark mode toggle

### ✅ Patient Information
- Editable patient details (name, age, Aadhaar ID, phone, visit type)
- Toggle between "Patient" and "Applying for Patient"
- Validation and status indicators

### ✅ Vitals Dashboard
- Six animated health vital cards:
  - Temperature (98.4°F 🌡️)
  - Heart Rate (78 BPM ❤️)
  - SpO₂ (96% 🫁)
  - Blood Glucose (102 mg/dL 🩸)
  - Height (172 cm 📏)
  - Weight (68 kg ⚖️)
- Real-time status indicators (normal/warning/critical)
- Last updated timestamps

### ✅ Auto-Assumption Report
- AI-powered health analysis
- Status indicators (stable/warning/critical)
- Action buttons: Refresh, Download PDF, Send to EMR
- Alert system for critical vitals

### ✅ Token Generator
- Symptom selection (up to 3 symptoms)
- Department recommendation based on symptoms
- Emergency mode toggle
- Token generation with QR code
- Queue management

### ✅ Voice Command Assistant
- Floating microphone button
- Voice recognition simulation
- Example commands modal
- Quick action shortcuts

### ✅ Navigation System
- Bottom navigation tabs
- Five main sections: Home, Vitals, Reports, Token, Commands
- Responsive design with active state indicators

### ✅ Past Records
- Search by Aadhaar ID, Token ID, or Phone Number
- Patient visit history
- Download and view detailed reports

## 🎨 Design System

### Colors
- **Primary**: `#005C9D` (Hospital Blue)
- **Accent**: `#D62828` (Hospital Red)
- **Background**: `#F8FAFC` (Soft White)
- **Text**: `#0F172A` (Slate)
- **Card**: `#FFFFFF`
- **Border**: `#CBD5E1`

### Typography
- **Font**: Inter (Google Fonts)
- **Fallback**: sans-serif

### Components
- Rounded corners (`rounded-2xl`)
- Subtle shadows (`shadow-md`)
- Hover effects (`hover:scale-[1.02]`)
- Smooth transitions (`duration-200`, `ease-in-out`)

## ⚙️ Tech Stack

- **Frontend**: React 18.3.1
- **Styling**: Tailwind CSS 4.1.11
- **Build Tool**: React Scripts 5.0.1
- **PostCSS**: Autoprefixer, PostCSS
- **Development**: Modern JavaScript (ES6+)

## 📁 Project Structure

```
/zuno-ui/
├── /public/
│   └── index.html
├── /src/
│   ├── /components/
│   │   ├── Header.jsx
│   │   ├── PatientInfo.jsx
│   │   ├── Vitals.jsx
│   │   ├── AutoReport.jsx
│   │   ├── TokenGenerator.jsx
│   │   ├── VoiceAssistant.jsx
│   │   ├── PastRecords.jsx
│   │   └── NavigationTabs.jsx
│   ├── App.jsx
│   ├── index.jsx
│   └── index.css
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd zuno-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## 🎮 Usage

### Navigation
- Use the bottom navigation tabs to switch between sections
- The Home tab shows patient info, vitals, and reports
- Each tab focuses on specific functionality

### Voice Commands
- Click the floating microphone button (bottom-right)
- Speak clearly and naturally
- Use commands like "Zuno, show vitals" or "Zuno, emergency mode"

### Token Generation
1. Select symptoms (up to 3)
2. Review recommended department
3. Enable emergency mode if needed
4. Generate token
5. Present token at the department

### Patient Records
1. Choose search type (Aadhaar/Token/Phone)
2. Enter search value
3. View patient history
4. Download reports as needed

## 🔧 Configuration

### Tailwind CSS
The design system is configured in `tailwind.config.js` with custom colors, fonts, and animations.

### Components
Each component is self-contained with its own state management using React hooks.

### Responsive Design
The UI is fully responsive and works on:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚨 Edge Cases Handled

- **Symptom Selection**: Maximum 3 symptoms with alert
- **Missing Vitals**: Skeleton loaders and "Awaiting Data" states
- **Emergency Mode**: Bypasses department logic
- **Voice Recognition**: Fallback to manual input
- **Network Issues**: Graceful error handling
- **Accessibility**: Keyboard navigation and screen reader support

## 🎯 Demo Features

### Interactive Elements
- Real-time clock updates
- Animated vital cards
- Voice command simulation
- Token generation with QR codes
- Search functionality with dummy data

### Mock Data
- Patient: Aryan Sharma (32 years)
- Aadhaar: 1234-5678-9012
- Phone: +91 9876543210
- Visit Type: Follow-up

## 🔮 Future Enhancements

- Real-time vitals integration
- Actual voice recognition API
- QR code generation
- PDF report generation
- EMR system integration
- Multi-language support
- Advanced analytics dashboard

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For support and questions, please contact the development team.

---

**Zuno Medical Assistant Robot UI** - Revolutionizing healthcare interaction through intelligent design and seamless user experience. 
