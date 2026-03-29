# 📐 Maths-Visuals: Interactive Mathematics Learning Platform

> **Learn Mathematics Through Interactive Visualizations and Animations**

An innovative web-based educational platform that transforms abstract mathematical concepts into engaging visual experiences. Designed for children and families to understand how formulas are derived and applied in real-world scenarios.

## 🎯 Project Mission

Make mathematics **fun, visual, and intuitive** by:
- Animating formula derivations step-by-step
- Showing real-life applications of mathematical concepts
- Providing interactive controls to explore variations
- Building intuition through visual exploration
- Supporting different learning styles

---

## 📚 Documentation

This project includes comprehensive planning documents:

### 📋 Core Documentation
1. **[PROJECT_PLAN.md](./PROJECT_PLAN.md)** - Complete project overview, features, and phases
   - Technology stack recommendations
   - Detailed project structure
   - Phase breakdown (Phase 1-4)
   - Feature sets by timeline

2. **[FORMULA_DATABASE.md](./FORMULA_DATABASE.md)** - Mathematical content planning
   - All formulas to be visualized
   - Visual strategy for each formula
   - Real-life applications
   - Animation techniques
   - Color schemes and timing

3. **[TECHNICAL_SETUP.md](./TECHNICAL_SETUP.md)** - Development guide
   - Step-by-step setup instructions
   - Component code examples
   - Type definitions
   - Testing strategy
   - Performance optimization

4. **[ANIMATION_STORYBOARDS.md](./ANIMATION_STORYBOARDS.md)** - Visual design guide
   - Detailed storyboards for each formula
   - Frame-by-frame animation plans
   - Design system specifications
   - Accessibility guidelines
   - Responsive design breakpoints

---

## 🎨 What Makes This Platform Special

### ✨ Interactive Visualizations
```
(a+b)² = a² + b² + 2ab

Instead of just showing the formula, users see:
- A visual square divided into color-coded sections
- How each section represents a mathematical component
- Interactive sliders to change 'a' and 'b' values
- Real-time updates showing the relationship
```

### 🎬 Step-by-Step Animations
- Formulas are broken into digestible steps
- Each step is animated smoothly
- Users control playback (play, pause, step forward/backward)
- Variables change are reflected immediately in the animation

### 🌍 Real-World Applications
Each formula includes practical examples:
- **Land Area Calculation**: (a+b)² for extended property boundaries
- **Frame Dimensions**: (a+b)(a-b) for photo frame measurements
- **Tank Volume**: Cubic formulas for container capacity
- **Projectile Motion**: Parabolas for trajectory analysis

### 👨‍👩‍👧 Design for Learning
- Child-friendly interface
- Color-coded mathematical elements
- Large, easy-to-read text
- Touch-friendly controls
- Dark mode support

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Code editor (VS Code recommended)

### Setup

```bash
# 1. Install dependencies
npm install

# 2. Install additional packages
npm install framer-motion three.js math.js katex react-katex

# 3. Start development server
npm run dev

# 4. Open browser
# Navigate to http://localhost:3000
```

For detailed setup instructions, see [TECHNICAL_SETUP.md](./TECHNICAL_SETUP.md#-quick-start-setup)

---

## 📁 Project Structure

```
Maths-Visuals/
├── src/
│   ├── components/
│   │   ├── Visualizations/    # Math visualization components
│   │   ├── Canvas/            # Canvas rendering components
│   │   ├── Controls/          # Interactive controls (sliders, buttons)
│   │   ├── Layout/            # Page layouts
│   │   └── UI/                # Reusable UI components
│   ├── lib/
│   │   ├── animations/        # Animation logic
│   │   ├── calculations/      # Math calculations
│   │   ├── constants/         # Configuration & colors
│   │   └── utils/             # Helper functions
│   ├── pages/                 # Next.js pages
│   ├── hooks/                 # Custom React hooks
│   ├── types/                 # TypeScript definitions
│   └── styles/                # Global styles
├── public/
│   ├── images/
│   ├── videos/
│   └── assets/
├── PROJECT_PLAN.md            # Overall project plan
├── FORMULA_DATABASE.md        # Math content details
├── TECHNICAL_SETUP.md         # Dev setup guide
├── ANIMATION_STORYBOARDS.md   # Visual design guide
└── README.md                  # This file
```

For detailed structure, see [PROJECT_PLAN.md](./PROJECT_PLAN.md#-project-structure)

---

## 📖 Phase Overview

### 🟢 Phase 1: MVP (Weeks 1-4)
Core algebra formulas with smooth animations
- (a+b)² visualization
- (a-b)² and (a+b)(a-b)
- Basic responsive design
- **Tech**: Next.js, Tailwind, Framer Motion

### 🟡 Phase 2: Core Features (Weeks 5-8)
Expand algebra, add geometry
- 6+ more algebraic formulas
- Triangle and circle area formulas
- Practice mode
- Quiz features

### 🟠 Phase 3: Advanced Visuals (Weeks 9-12)
3D geometry and trigonometry
- 3D visualizations with Three.js
- Volume calculations
- Trigonometric ratios

### 🔴 Phase 4: Complete Platform (Weeks 13-16)
Full feature platform
- User accounts and progress tracking
- Community features
- Statistics and probability
- Performance achievements

See [PROJECT_PLAN.md](./PROJECT_PLAN.md#-feature-set-by-phase) for detailed breakdown

---

## 🛠️ Technology Stack

### Frontend Framework
- **Next.js 14+** - React framework
- **React 18+** - Component library
- **TypeScript** - Type safety

### Animation & Graphics
- **Framer Motion** - Smooth 2D animations
- **Three.js** - 3D visualizations (Phase 3+)
- **SVG & Canvas** - Vector graphics

### Mathematics
- **Math.js** - Complex math operations
- **KaTeX** - Beautiful formula rendering

### Styling
- **Tailwind CSS** - Utility-first CSS
- **CSS Animations** - Keyframe animations

### State Management
- **Zustand** - Lightweight state management

### UI Components
- **Shadcn/ui** - Pre-built accessible components
- **Radix UI** - Headless UI primitives

See [TECHNICAL_SETUP.md](./TECHNICAL_SETUP.md#-technology-stack) for full details

---

## 📚 Formula Catalog (MVP)

### Algebra - Algebraic Identities

| Formula | Easy | Status |
|---------|------|--------|
| (a+b)² = a² + b² + 2ab | ✓ | 📋 Planned |
| (a-b)² = a² + b² - 2ab | ✓ | 📋 Planned |
| (a+b)(a-b) = a² - b² | ✓ | 📋 Planned |
| (a+b)³ = a³ + 3a²b + 3ab² + b³ | ✗ | 📋 Planned |
| a³ + b³ = (a+b)(a² - ab + b²) | ✗ | 📋 Planned |
| a³ - b³ = (a-b)(a² + ab + b²) | ✗ | 📋 Planned |

**Status Legend**: 🟢 In Progress | 🟡 Not Started | 📋 Planned | 🟢 Complete

Complete formula database: [FORMULA_DATABASE.md](./FORMULA_DATABASE.md)

---

## 🎬 Animation Examples

### (a+b)² = a² + b² + 2ab Animation Flow:

```
Step 1: Introduction (2s)
└─ Show (a+b)² as single square

Step 2: Expand Components (3s)
├─ Red section: a² = 9
├─ Blue section: b² = 4  
└─ Green sections: 2ab = 12

Step 3: Formula Display (2s)
└─ Show combined form: 9 + 4 + 12 = 25

Step 4: Interactive Mode (User-controlled)
└─ Sliders to change a and b values
└─ Real-time updates and calculations

Step 5: Real-Life Example (User-controlled)
└─ Land area calculation scenario
└─ Input custom values and calculate
```

See [ANIMATION_STORYBOARDS.md](./ANIMATION_STORYBOARDS.md) for detailed storyboards

---

## 🎯 Key Features

### For Students
- 🎨 Visual, colorful representations
- ▶️ Playable, pausable animations
- 🎮 Interactive parameter controls
- 📊 Practice problems and quizzes
- 📱 Mobile-friendly design

### For Parents/Teachers
- 📈 Progress tracking
- 📚 Comprehensive curriculum coverage
- 🧪 Assessment tools
- 📖 Detailed explanations
- 🔒 Safe, ad-free environment

---

## 💻 Development

### Available Scripts

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Run production build locally
npm start

# Run linting
npm run lint

# Format code
npx prettier --write .

# Run tests
npm run test
```

### Development Checklist

- [ ] Setup Next.js project
- [ ] Install dependencies
- [ ] Create component structure
- [ ] Build first visualization
- [ ] Add animations with Framer Motion
- [ ] Create interactive controls
- [ ] Add real-life examples
- [ ] Implement responsive design
- [ ] Test on mobile devices
- [ ] Performance optimization
- [ ] Deploy to production

---

## 🎨 Design System

### Color Palette
```
Mathematical Variables:
- a (Variable A): Red #EF4444
- b (Variable B): Blue #3B82F6
- ab (Product): Green #10B981
- Coefficients: Purple #A855F7

Neutral:
- Background: #F3F4F6
- Text: #1F2937
- Borders: #D1D5DB

Status:
- Success: #15803D
- Error: #991B1B
- Info: #0369A1
```

### Typography
- Headings: Bold, 24-32px
- Labels: Semibold, 14-18px
- Body: Regular, 12-16px
- Formulas: 18px+ (KaTeX rendered)

See [ANIMATION_STORYBOARDS.md](./ANIMATION_STORYBOARDS.md#-design-system) for complete design details

---

## ♿ Accessibility

This platform is built with accessibility in mind:

- ✓ High contrast colors (WCAG AA compliant)
- ✓ Keyboard navigation throughout
- ✓ Screen reader support
- ✓ Captions for all narration
- ✓ Pause/resume for all animations
- ✓ Adjustable animation speed
- ✓ Large touch targets (48px+)

See [ANIMATION_STORYBOARDS.md](./ANIMATION_STORYBOARDS.md#-accessibility-considerations) for full guidelines

---

## 📊 Success Metrics

We measure success through:

- **Engagement**: Time spent on each formula
- **Comprehension**: Quiz completion rates
- **Retention**: Progress on follow-up assessments
- **Satisfaction**: User feedback and ratings
- **Accessibility**: Usage by diverse learners

---

## 👥 Target Audience

- **Primary**: Students aged 8-18 learning mathematics
- **Secondary**: Parents helping with homework
- **Tertiary**: Teachers supplementing lessons
- **Inclusive**: Support for different learning styles and abilities

---

## 🚀 Getting Help

### Resources
- **Next.js Docs**: https://nextjs.org/docs
- **Framer Motion**: https://www.framer.com/motion/
- **Three.js**: https://threejs.org/docs/
- **Tailwind CSS**: https://tailwindcss.com/docs
- **Math.js**: https://mathjs.org/
- **KaTeX**: https://katex.org/

### Documentation
- [PROJECT_PLAN.md](./PROJECT_PLAN.md) - Complete planning
- [FORMULA_DATABASE.md](./FORMULA_DATABASE.md) - Content details
- [TECHNICAL_SETUP.md](./TECHNICAL_SETUP.md) - Setup guide
- [ANIMATION_STORYBOARDS.md](./ANIMATION_STORYBOARDS.md) - Design guide

---

## 📝 Contributing

Contributions are welcome! Whether you're:
- Fixing bugs
- Adding new formulas
- Improving visualizations
- Enhancing accessibility
- Improving documentation

Please follow our contribution guidelines and code of conduct.

---

## 📄 License

This project is open source and available under the MIT License.

---

## 🙏 Acknowledgments

Inspired by:
- Khan Academy's visual approach to learning
- Desmos interactive graphing
- 3Blue1Brown's mathematical visualizations
- Montessori education principles

---

## 📞 Get in Touch

Have questions or suggestions? We'd love to hear from you!

---

**Last Updated**: March 28, 2026

Made with ❤️ for students and learners everywhere.