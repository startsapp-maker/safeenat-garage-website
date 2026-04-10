# Safeenat Al Sahra Auto Maintenance Workshop - Product Requirements Document

## Original Problem Statement
Build a premium website for Safeenat Al Sahra Auto Maintenance Workshop L.L.C garage. The website should be mobile responsive, more attractive with animations.

## User Personas
1. **Car Owners**: Looking for reliable auto maintenance and repair services
2. **Luxury Car Owners**: Seeking premium care for high-end vehicles
3. **Local Residents**: In Sharjah Industrial Area 11 needing quick vehicle service
4. **Mobile Users**: Accessing the site on smartphones to book services or contact

## Core Requirements
- Single-page responsive website
- Premium design with professional aesthetics
- Smooth animations and interactions
- Mobile-first approach
- Contact form for service inquiries
- WhatsApp integration for instant communication
- Display all services and specialities
- Business information and location details
- Customer testimonials
- Stats showcase

## Technical Architecture
- **Frontend**: React with React Router
- **UI Framework**: Shadcn UI components
- **Styling**: Tailwind CSS with custom animations
- **Notifications**: Sonner for toast messages
- **Icons**: Lucide React
- **State Management**: React Hooks

## What's Been Implemented (December 2025)

### Frontend Components ✅
1. **Header Component** (`/app/frontend/src/components/Header.jsx`)
   - Fixed navigation with scroll effect
   - Mobile responsive menu
   - Smooth scroll to sections
   - Call Now CTA button

2. **Hero Section** (`/app/frontend/src/components/Hero.jsx`)
   - Full-screen hero with professional garage image
   - Animated content with fade-in effects
   - CTA buttons (Book Service, WhatsApp)
   - Business contact information display
   - Scroll indicator animation

3. **Services Section** (`/app/frontend/src/components/Services.jsx`)
   - 11 service cards with icons
   - Staggered animation on scroll
   - Hover effects with shadow and border transitions
   - Icon color transitions

4. **Specialities Section** (`/app/frontend/src/components/Specialities.jsx`)
   - 9 speciality cards
   - Gradient backgrounds with hover effects
   - Bottom border animation on hover
   - Scroll-triggered animations

5. **About Section** (`/app/frontend/src/components/About.jsx`)
   - Value propositions (Multi Brands, Customer Satisfaction, Quality)
   - Customer testimonials with star ratings
   - Stats section (Years, Customers, Brands, Satisfaction)
   - Animated cards

6. **Contact Section** (`/app/frontend/src/components/Contact.jsx`)
   - Contact information cards (Phone, WhatsApp, Email, Location, Hours)
   - Contact form with validation
   - Toast notification on form submission (MOCKED)
   - Responsive two-column layout

7. **Footer Component** (`/app/frontend/src/components/Footer.jsx`)
   - Company information
   - Quick navigation links
   - Service links
   - Contact details
   - Social media icons
   - Copyright information

### Mock Data ✅
File: `/app/frontend/src/data/mock.js`
- Business information (name, location, contact, hours)
- 11 services with descriptions
- 9 specialities
- 3 value propositions
- 3 customer testimonials
- Gallery images from Pexels/Unsplash

### Styling & Design ✅
- Custom CSS in `/app/frontend/src/App.css`:
  - Smooth scrolling
  - Custom scrollbar (sky blue theme)
  - Transition effects for interactive elements
  - Focus rings for accessibility
- Premium blue color scheme (sky-600, sky-700)
- No dark gradients (following design guidelines)
- Lucide React icons (no emoji icons)
- Proper spacing and whitespace
- Mobile responsive breakpoints

### Features Working (Frontend Only)
- ✅ Smooth scroll navigation
- ✅ Mobile menu toggle
- ✅ Hover animations on all cards
- ✅ Scroll-triggered animations
- ✅ Contact form (MOCKED - saves to browser state, shows toast)
- ✅ WhatsApp integration (direct link)
- ✅ Phone call links
- ✅ Responsive design (desktop, tablet, mobile)

## Prioritized Backlog

### P0 - Backend Implementation (Next Phase)
1. **Database Models**
   - Contact/Inquiry model (name, email, phone, service, message, timestamp)
   - Newsletter subscription model (optional)

2. **API Endpoints**
   - POST `/api/contact` - Submit contact form
   - GET `/api/contact` - Retrieve inquiries (admin)
   - POST `/api/newsletter` - Newsletter subscription (optional)

3. **Frontend-Backend Integration**
   - Remove mock contact form submission
   - Connect to real API endpoints
   - Add proper error handling
   - Loading states for form submission

### P1 - Enhancements
1. **Admin Dashboard**
   - View contact form submissions
   - Mark inquiries as resolved
   - Export customer data

2. **Additional Features**
   - Service booking system with calendar
   - Email notifications for new inquiries
   - SMS notifications
   - Google Maps integration for location

### P2 - Nice to Have
1. **Performance Optimization**
   - Image lazy loading
   - Code splitting
   - Performance monitoring

2. **SEO & Analytics**
   - Meta tags optimization
   - Google Analytics integration
   - Structured data markup

3. **Additional Content**
   - Blog section for automotive tips
   - Before/after gallery
   - Team member profiles
   - Service pricing page

## Next Tasks
1. ✅ Build premium frontend with mock data
2. 🔄 User review and feedback on design
3. ⏭️ Implement backend API for contact form
4. ⏭️ Integrate frontend with backend
5. ⏭️ Testing (backend + frontend E2E)
6. ⏭️ Deploy to production

## API Contracts (To Be Implemented)

### POST /api/contact
**Request:**
```json
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "service": "string (optional)",
  "message": "string"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Thank you! We will contact you soon.",
  "inquiry_id": "string"
}
```

### GET /api/contact (Admin only)
**Response:**
```json
{
  "inquiries": [
    {
      "id": "string",
      "name": "string",
      "email": "string",
      "phone": "string",
      "service": "string",
      "message": "string",
      "timestamp": "datetime",
      "status": "pending|resolved"
    }
  ]
}
```

## Notes
- Contact form currently uses MOCK data (console.log + toast notification)
- WhatsApp integration is functional (direct link to WhatsApp)
- All animations and interactions are working
- Images sourced from Pexels and Unsplash
- Design follows premium standards with no dark gradients
- Mobile responsive tested on 375px viewport
