# Hope Paws - Animal Welfare Platform

## Overview
Hope Paws is a modern, compassionate animal welfare platform dedicated to ensuring the safety and well-being of stray animals through community-driven rescue efforts, transparent donations, and comprehensive veterinary services.

## Purpose
- **Emergency Reporting**: Enable citizens to quickly report injured or distressed animals
- **Veterinary Directory**: Connect people with trusted veterinary clinics and services
- **Transparent Donations**: Facilitate donations with complete transparency and accountability
- **Community Building**: Unite volunteers, donors, and animal lovers in a common mission

## Current State (Full Featured Application)
The application is fully functional with advanced features and modern architecture:
- **Frontend**: React with TypeScript, Tailwind CSS, Shadcn UI components
- **Backend**: Express.js with TypeScript, in-memory storage
- **Storage**: MemStorage with 10 Jaipur veterinary clinics (bilingual data)
- **Design System**: Warm, compassionate color palette (greens and oranges)
- **Notifications**: Email notification structure in place (console-based for MVP)
- **Localization**: Hindi/English bilingual support for Jaipur clinics
- **Maps Integration**: Google Maps embed for clinic locations

## Recent Changes (October 27, 2025)
### Phase 2: Advanced Features Implementation
- ✅ **Jaipur Veterinary Directory**: 10 Jaipur-specific clinics with GPS coordinates
- ✅ **Bilingual Support**: Hindi/English toggle for clinic names and addresses
- ✅ **Interactive Maps**: Google Maps integration with direction links
- ✅ **Admin Dashboard**: Full management system for reports, donations, and volunteers
- ✅ **Volunteer System**: Registration form with skills and availability tracking
- ✅ **Emergency Tracking**: ID and email-based status lookup for reporters
- ✅ **Status Management**: Admin can update emergency report status with notes
- ✅ **Enhanced Navigation**: Added links for all new features

### Phase 1: MVP Implementation (Completed)
- ✅ Complete schema definitions for all data models
- ✅ Beautiful, accessible UI for all pages with hero images
- ✅ Full backend implementation with API endpoints and validation
- ✅ Frontend-backend integration with React Query
- ✅ Cache invalidation for all mutations
- ✅ Email notification structure (console-based, ready for SMTP integration)
- ✅ End-to-end testing of all core user journeys
- ✅ Responsive design for mobile and desktop
- ✅ Loading states and error handling throughout

### Pages Implemented
1. **Homepage**: Hero section, impact statistics, how it works, services overview
2. **Emergency Reporting**: Multi-step form wizard (3 steps)
3. **Veterinary Directory**: Search, filter, map view, bilingual toggle (Hindi/English), Jaipur-specific
4. **Track Emergency**: ID and email-based lookup with real-time status updates
5. **Volunteer**: Registration form with skills, availability, and contact information
6. **Admin Dashboard**: Tabs for managing emergency reports, donations, and volunteers
7. **Donate**: Preset amounts, UPI integration, donation tracking
8. **About Us**: Mission statement, team profiles, organizational timeline
9. **Contact**: Contact form with validation

## Project Architecture

### Frontend Structure
```
client/src/
├── pages/           # Route pages
│   ├── Home.tsx                 # Landing page with hero and sections
│   ├── Emergency.tsx            # 3-step emergency reporting wizard
│   ├── Directory.tsx            # Veterinary directory with map/list view, bilingual
│   ├── TrackEmergency.tsx       # ID/email-based status tracking
│   ├── Volunteer.tsx            # Volunteer registration form
│   ├── Admin.tsx                # Admin dashboard (reports, donations, volunteers)
│   ├── Donate.tsx               # Donation form with UPI
│   ├── About.tsx                # Mission, team, timeline
│   └── Contact.tsx              # Contact form
├── components/      # Reusable components
│   ├── Navigation.tsx           # Main navigation bar (updated with new pages)
│   ├── Footer.tsx               # Footer with links (updated with new pages)
│   └── ui/                      # Shadcn UI components
├── lib/
│   └── queryClient.ts           # React Query setup
└── App.tsx          # Root component with routing
```

### Backend Structure
```
server/
├── routes.ts        # All API endpoints with validation
├── storage.ts       # In-memory storage implementation
└── index.ts         # Express server setup
```

### Shared
```
shared/
└── schema.ts        # Drizzle schemas and Zod validation
```

## Data Models

### Emergency Reports
- Location (required), animal type, description (required)
- Urgency level: low/medium/high/critical
- Contact: name, email, phone (all required)
- **Status tracking**: pending/in-progress/resolved/closed
- **Admin notes**: Optional notes for status updates
- **Timestamps**: createdAt and updatedAt for tracking changes

### Veterinary Clinics
- Name, address, city, phone
- **Bilingual data**: Hindi name (nameHi) and address (addressHi)
- **GPS coordinates**: latitude and longitude for map integration
- Services array (e.g., Emergency Care, Surgery, Vaccination)
- **10 Jaipur clinics** pre-seeded with authentic data

### Volunteers
- Name, email, phone (all required)
- **Skills**: Array of skills (Animal Handling, First Aid, Transportation, etc.)
- **Availability**: morning/afternoon/evening/night/weekends
- **Location**: City-based for dispatch
- Timestamp tracking

### Donations
- Donor name, amount, transaction number
- Mobile number for contact
- Timestamp tracking

### Contact Messages
- Name, email, phone, message
- Timestamp tracking

## API Endpoints

### Emergency Reports
- `POST /api/emergency-reports` - Submit new emergency report
- `GET /api/emergency-reports` - Get all emergency reports
- `GET /api/emergency-reports/:id` - Get specific report
- **`PATCH /api/emergency-reports/:id`** - Update report status (admin)

### Veterinary Clinics
- `GET /api/veterinary-clinics` - Get all Jaipur clinics with bilingual data
- `GET /api/veterinary-clinics/:id` - Get specific clinic

### Volunteers
- **`POST /api/volunteers`** - Register new volunteer
- **`GET /api/volunteers`** - Get all volunteers (admin)

### Donations
- `POST /api/donations` - Submit new donation
- `GET /api/donations` - Get all donations

### Contact Messages
- `POST /api/contact-messages` - Submit contact message
- `GET /api/contact-messages` - Get all messages

## Features Status

### Core Features (All Complete)
✅ Homepage with engaging hero and service cards
✅ Emergency reporting multi-step form (3 steps)
✅ **Jaipur veterinary directory** with bilingual support (Hindi/English)
✅ **Interactive map view** with Google Maps integration
✅ **Emergency status tracking** for reporters (ID and email lookup)
✅ **Admin dashboard** for managing reports, donations, and volunteers
✅ **Volunteer registration** system with skills and availability
✅ **Status management** - admin can update report status with notes
✅ Donation form with preset amounts and UPI
✅ About Us with team and organizational timeline
✅ Contact form with validation
✅ Responsive navigation and footer with all new features
✅ Beautiful loading states and error handling
✅ Backend API endpoints for all features
✅ Email notification system structure (console-based)
✅ Data persistence with in-memory storage
✅ Form submission handling with React Query
✅ Cache invalidation for real-time UI updates
✅ End-to-end testing complete

### Future Enhancements
- [ ] Real email delivery (requires SMTP credentials)
- [ ] Database persistence (PostgreSQL migration from MemStorage)
- [ ] Admin dashboard for managing reports and donations
- [ ] User authentication for tracking donations
- [ ] Photo uploads for emergency reports
- [ ] Maps integration for emergency location visualization
- [ ] Analytics dashboard for impact tracking

## Design Principles
1. **Compassionate Urgency**: Balance emotional appeal with quick access to emergency actions
2. **Trust Through Transparency**: Showcase impact and clear processes
3. **Mobile-First**: All features work seamlessly on mobile devices
4. **Visual Storytelling**: Authentic imagery to connect emotionally

## Color Palette
- **Primary (Green)**: `hsl(145, 65%, 38%)` - Hope, growth, nature, life
- **Secondary (Teal)**: `hsl(173, 58%, 39%)` - Calm, trust, healing
- **Accent (Orange)**: `hsl(24, 86%, 52%)` - Warmth, care, compassion, action
- **Destructive (Red)**: `hsl(0, 84%, 60%)` - Emergency, urgency
- Carefully chosen to evoke emotional connection while maintaining accessibility

## Typography
- **Display Font**: Poppins - Warm, friendly headings
- **Body Font**: Inter - Clean, highly readable content
- **Accent Font**: Space Grotesk - Statistics and impact numbers

## Email Notifications

### Current State (MVP)
The application has a complete email notification structure that logs to console:
- Emergency reports notify admin team with urgency level and details
- Donations send confirmation to donor and notification to admin
- Contact messages notify admin team and send auto-reply to sender

### Email Recipients (from original Flask app)
- **Admin Team**: gta.thelegend@gmail.com, kartikuma9261@gmail.com
- **Donors**: Confirmation sent to provided email
- **Contact Form**: Auto-reply sent to sender

### To Enable Real Email Delivery
To switch from console logging to actual email delivery, you'll need to:
1. Set up SMTP service (Gmail, SendGrid, AWS SES, etc.)
2. Add environment variables for email configuration:
   - `SMTP_HOST`
   - `SMTP_PORT`
   - `SMTP_USER`
   - `SMTP_PASSWORD`
   - `ADMIN_EMAIL_1` (gta.thelegend@gmail.com)
   - `ADMIN_EMAIL_2` (kartikuma9261@gmail.com)
3. Update the `send*Notification` functions in `server/routes.ts` to use an email library (nodemailer, etc.)

## Testing

### End-to-End Tests Completed
All core user journeys have been tested and verified:
1. ✅ Homepage display and navigation
2. ✅ Emergency report submission (all 3 steps)
3. ✅ Veterinary directory search and browsing
4. ✅ Donation submission with preset amounts
5. ✅ Contact form submission
6. ✅ About page display
7. ✅ Form validation and error handling
8. ✅ Success notifications and form resets
9. ✅ Cache invalidation after mutations

### Test Results
- All forms submit successfully
- Success toasts appear on every submission
- Forms reset after successful submission
- Directory search filters clinics correctly
- Responsive design works on all screen sizes
- No console errors or warnings (except minor Browserslist notice)

## How to Run

### Development
The application is configured to run automatically:
```bash
npm run dev
```
This starts both the Express backend (port 5000) and Vite frontend dev server.

### Environment
- Node.js with TypeScript
- In-memory storage (no database setup required)
- All dependencies installed via packager

## Next Steps for Production

1. **Email Integration** (when credentials available):
   - Set up SMTP service
   - Update notification functions to send real emails
   
2. **Database Migration** (optional):
   - Migrate from MemStorage to PostgreSQL
   - Set up Drizzle ORM with actual database
   - Add database migrations
   
3. **Deployment**:
   - Use Replit's built-in deployment (publishing)
   - Configure environment variables for production
   - Set up custom domain if desired

4. **Admin Features**:
   - Admin dashboard for managing reports
   - Donation tracking and reporting
   - Volunteer management

## User Preferences
- Use warm, compassionate design language
- Mobile-first approach for all features
- Maintain emotional connection through imagery
- Prioritize quick emergency reporting flow
- Show impact through statistics and storytelling
