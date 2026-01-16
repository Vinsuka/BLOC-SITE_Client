# BLOC Estate - Real Estate Landing Page

A modern, fully responsive real estate landing page built with Next.js 14 and Tailwind CSS. This project replicates the layout and functionality of popular real estate websites like 99acres and PropertyFinder, with a clean, modern design tailored for the BLOC brand.

## 🚀 Features

- **Fully Responsive Design** - Optimized for mobile, tablet, and desktop
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Interactive Search** - City-based property filtering functionality
- **Component-Based Architecture** - Modular, reusable React components
- **Smooth Animations** - Framer Motion powered transitions and hover effects
- **SEO Optimized** - Semantic HTML structure and meta tags
- **Performance Optimized** - Fast loading with Next.js 14 features

## 🏗️ Project Structure

```
/app
  /components
    Navbar.tsx              # Navigation header with sticky behavior
    HeroSearch.tsx          # Hero section with search functionality
    FeatureIcons.tsx        # Feature showcase with icons
    ProjectsSection.tsx     # New projects with city filtering
    SearchCategories.tsx    # Search categories grid
    TopPicksCarousel.tsx    # Featured properties carousel
    Localities.tsx          # Popular localities section
    WhyChooseBloc.tsx       # Why choose us section
    Footer.tsx              # Footer with links and contact info
  /data
    properties.json         # Mock property data
  globals.css              # Global styles and Tailwind configuration
  layout.tsx               # Root layout component
  page.tsx                 # Main landing page
```

## 🎨 Design System

### Color Palette
- **Primary Green**: #2ECC71 (buttons, accents, highlights)
- **Background**: White with gray-50 sections
- **Text**: Gray-900 (headings), Gray-600 (body text)
- **Shadows**: Subtle gray shadows with hover effects

### Typography
- **Font**: Inter (Google Fonts)
- **Headings**: Bold, various sizes (text-3xl to text-6xl)
- **Body**: Regular weight, readable line heights

### Components
- **Buttons**: Rounded-full design with hover effects
- **Cards**: Rounded-2xl with shadow-lg and hover animations
- **Sections**: Consistent padding (py-16, px-8)

## 🛠️ Technologies Used

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Lucide React** - Icon library
- **React Slick** - Carousel component

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (sm)
- **Tablet**: 768px - 1024px (md)
- **Desktop**: > 1024px (lg)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd bloc-estate
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🎯 Key Features Implemented

### 1. Hero Section
- Full-width background image with overlay
- Centered search bar with city dropdown
- Quick stats display
- Smooth animations on load

### 2. Navigation
- Sticky navbar with scroll effects
- Mobile-responsive hamburger menu
- Smooth hover transitions
- Brand logo with accent color

### 3. Property Search
- City-based filtering system
- Real-time search results
- Mock data integration
- Responsive property cards

### 4. Interactive Components
- City tab navigation for projects
- Property carousel with navigation
- WhatsApp integration for contact
- Hover effects and animations

### 5. Content Sections
- Feature icons with descriptions
- New projects showcase
- Search categories grid
- Popular localities
- Why choose us section
- Comprehensive footer

## 🎨 Customization

### Colors
Update the color palette in `tailwind.config.js`:
```javascript
colors: {
  primary: {
    500: '#2ECC71', // Change this for different accent color
    // ... other shades
  }
}
```

### Content
- Update property data in `/app/data/properties.json`
- Modify component content in individual component files
- Change contact information in Footer component

### Styling
- Global styles in `/app/globals.css`
- Component-specific styles using Tailwind classes
- Custom animations in `tailwind.config.js`

## 📱 Mobile Optimization

- Touch-friendly button sizes
- Horizontal scroll for localities on mobile
- Responsive grid layouts
- Optimized images and loading
- Mobile-first design approach

## 🔧 Development Notes

- All components are client-side rendered for interactivity
- Mock data is stored in JSON format for easy modification
- TypeScript interfaces ensure type safety
- Component props are properly typed
- Responsive design uses Tailwind's mobile-first approach

## 🚀 Deployment

This project can be deployed to any platform that supports Next.js:

- **Vercel** (recommended)
- **Netlify**
- **AWS Amplify**
- **Heroku**

For Vercel deployment:
```bash
npm run build
# Deploy to Vercel
```

## 📄 License

This project is created for demonstration purposes. Feel free to use and modify as needed.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: info@blocestate.lk
- Phone: +94 77 123 4567

---

Built with ❤️ using Next.js 14 and Tailwind CSS



