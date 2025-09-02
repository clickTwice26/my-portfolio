# The Story of asd - Portfolio

A production-ready portfolio web application built with Next.js and Tailwind CSS, featuring a unique book-themed user interface with smooth page-flipping animations.

## 🎭 Theme Concept

This portfolio is designed as an interactive digital book where:
- The homepage appears as a **book cover** with the title "The Story of asd"
- Clicking the cover **opens the book** with a smooth animation
- Each section of the portfolio appears as a **page** in the book
- Navigation includes **page-flipping animations** using Framer Motion
- The design maintains a classic book aesthetic with serif fonts and paper-like textures

## 📖 Sections

### About Me
- **Name**: asd
- **From**: Bangladesh  
- **Passion**: Problem solver, lifelong learner
- **Interests**: AI, Climate Action, Sustainable Tech, Software Development

### Skills
- **Full-stack Development**: FastAPI, Flask, Spring Boot, Next.js
- **Databases**: PostgreSQL, MySQL, Redis
- **AI/ML**: RAG systems, NLP, emotion detection, ML pipelines
- **Cloud & DevOps**: Nginx, Docker, Prometheus, Grafana, Ubuntu servers

### Projects
- **RAG Chatbot** (FastAPI + PostgreSQL + OpenAI)
- **AI Quiz Platform** (Spring Boot + PostgreSQL + Redis)
- **Student Helper Chatbot** (Flask + OpenAI)
- **Climate Awareness App** (Next.js + NASA APIs)

### Team & Collaborations
- NASA Space Apps Challenge participation
- Global climate tech collaborations
- Open source contributions

### Contact
- Email: your_email_here@example.com
- GitHub: github.com/your_github_here
- LinkedIn: linkedin.com/in/your_linkedin_here

> **Note**: Please update the contact information in `src/components/pages/ContactPage.tsx` with actual details.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd my-portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Design Features

### Visual Design
- **Color Palette**: Soft beige/ivory background (like old paper), dark brown/black text, gold accents
- **Typography**: Crimson Text (serif font) for authentic book feel
- **Layout**: Clean book pages with curved edges and subtle shadows
- **Responsive**: Mobile-friendly with adapted page-flipping animations

### Animations
- **Book Opening**: Scale and rotation animation when transitioning from cover to pages
- **Page Flipping**: 3D CSS transforms with Framer Motion for smooth page transitions
- **Staggered Animations**: Content appears with staggered timing for engaging UX
- **Hover Effects**: Subtle hover animations on interactive elements

### Navigation
- **Next/Previous Buttons**: Styled like bookmarks at the bottom of each page
- **Page Indicators**: Dots showing current page position
- **Keyboard Support**: Arrow keys for navigation
- **Smooth Transitions**: All page changes include flip animations

## 🛠 Technology Stack

- **Framework**: Next.js 15.5.2 with App Router
- **Styling**: Tailwind CSS with custom book-themed configuration
- **Animations**: Framer Motion for page transitions and micro-interactions
- **TypeScript**: Full type safety throughout the application
- **Fonts**: Crimson Text (Google Fonts) for authentic book typography
- **Icons**: Emoji-based icons for clean, universal design

## 📱 Responsive Design

The portfolio is fully responsive and maintains the book theme across all devices:

- **Desktop**: Full book experience with 3D page flipping
- **Tablet**: Adapted book layout with touch-friendly navigation
- **Mobile**: Simplified but still book-themed interface

## 🔧 Customization

### Updating Personal Information

1. **About Page**: Edit `src/components/pages/AboutPage.tsx`
2. **Skills**: Modify skill categories and levels in `src/components/pages/SkillsPage.tsx`
3. **Projects**: Update project details in `src/components/pages/ProjectsPage.tsx`
4. **Contact Info**: Replace placeholder contact details in `src/components/pages/ContactPage.tsx`

### Styling Customization

The Tailwind configuration in `tailwind.config.js` includes custom:
- **Colors**: Paper, parchment, ink, accent, gold
- **Fonts**: Book-specific font families
- **Animations**: Custom keyframes for book-themed animations
- **Shadows**: Book and page shadow effects

### Adding New Pages

1. Create a new component in `src/components/pages/`
2. Add it to the `pages` array in `src/components/BookPages.tsx`
3. The navigation will automatically update

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Upload the .next folder to Netlify
```

### Other Platforms
The application builds to static files and can be deployed on any platform that supports Node.js or static hosting.

## 📈 Performance Optimizations

- **Next.js Image Component**: Optimized image loading
- **Static Generation**: Pages pre-rendered for better performance
- **Code Splitting**: Automatic code splitting by Next.js
- **Tailwind Purging**: Unused CSS automatically removed in production
- **Font Optimization**: Google Fonts optimized by Next.js

## 🎯 SEO Features

- **Metadata**: Comprehensive meta tags in layout
- **OpenGraph**: Social media sharing optimization
- **Semantic HTML**: Proper heading structure and semantic elements
- **Performance**: Fast loading times for better search rankings

## 🔮 Future Enhancements

- Dark/Light theme toggle
- More interactive animations
- Blog section with markdown support
- Project detail modals
- Contact form functionality
- Multi-language support

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Feel free to fork this project and adapt it for your own portfolio. If you make improvements that could benefit others, pull requests are welcome!

---

**Built with ❤️ by asd**

*"Every problem is an opportunity to learn and grow"*
