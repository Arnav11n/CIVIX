# Overview

CIVIX - The People's Portal is a retro 1999-style government dashboard designed to provide citizens with access to government services through an authentic period web experience. Built for low-bandwidth connections and legacy browsers (Netscape 4.0+ and Internet Explorer 5.0+), the application now features eleven comprehensive modules: Landing Page, GovWatch (policy monitoring), E-Forms (government applications), HealthTrack (vaccination records), PricePulse (market pricing), EduConnect (education services), Inbox (message board), Analytics (market insights dashboard), Projects (geo-mapped public infrastructure), Alerts (personalized notifications), and API (developer endpoints). The system emphasizes accessibility, offline functionality, period-appropriate design patterns, multi-language support, and data-rich tools while delivering essential government services with SMS/Email alert capabilities.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The application uses a purely client-side architecture built with 1999 web standards:
- **HTML4/XHTML 1.0 Transitional** with table-based layouts for cross-browser compatibility
- **CSS2** styling with web-safe color palettes (#0066CC, #FFCC00, #FFFFFF) and minimal CSS3 fallbacks
- **Vanilla JavaScript** without frameworks, compatible with legacy browsers
- **Fixed 800x600 pixel layout** optimized for CRT monitors and dial-up connections
- **AppCache manifest** for offline functionality with sync status indicators
- **Multi-language support** for English, Spanish, and Filipino with client-side translation system
- **Interactive ASCII charts** for data visualization within 1999 constraints

## Design Patterns
- **Multi-step form wizard** with progress tracking and validation
- **Tabbed interfaces** for service organization within modules
- **Real-time data simulation** with 30-second auto-refresh intervals
- **Print-optimized layouts** via CSS media queries for form summaries
- **Keyboard navigation** with accesskey attributes for accessibility
- **Loading states** with pixel-art spinners for slow connections

## Data Management
- **Client-side data storage** using JavaScript objects and arrays
- **Simulated encryption** with AES-style form protection before submission
- **Local caching** through AppCache for offline operation
- **Timestamp tracking** for sync status and last update indicators
- **Real-time market data simulation** with 30-second refresh cycles
- **Alert subscription management** with status tracking and notification history
- **Project geographic mapping** with ASCII coordinate visualization

## User Interface Components
- **CRT-style visual effects** with drop shadows and beveled buttons
- **Pixel-art icon placeholders** for retro aesthetic
- **High-contrast color scheme** for accessibility
- **Table-based responsive layouts** that maintain structure across browsers
- **ARIA roles and labels** for screen reader compatibility

# External Dependencies

## Legacy Browser Support
- **Netscape Navigator 4.0+** compatibility requirements
- **Internet Explorer 5.0+** support with CSS2 feature detection
- **Web-safe font stacks** including MS Sans Serif and Courier New

## Offline Capabilities
- **AppCache manifest** for caching static assets and enabling offline use
- **Local storage simulation** through JavaScript variables for session data
- **Sync status indicators** showing connection state and last update times

## Communication Services
- **Twilio SMS API** for mobile alert notifications (optional with fallback)
- **Email service simulation** for alert notifications (production would use SendGrid/SES)
- **Real-time notification system** with delivery tracking and status

## New Features Modules
- **Analytics Dashboard** with interactive ASCII charts for market insights
- **Geographic Project Mapping** with coordinate-based ASCII visualization 
- **Personalized Alert Center** with price thresholds and deadline notifications
- **Developer API Documentation** with read-only endpoints for NGOs/entrepreneurs
- **Multi-language Support** with English, Spanish, and Filipino translations

## Simulated Integrations
- **Government data feeds** simulated through JavaScript arrays and objects
- **Form submission endpoints** mocked for demonstration purposes
- **Real-time updates** achieved through client-side timers and data rotation
- **Print services** via browser print CSS media queries
- **Market price feeds** with historical data generation and trend analysis
- **Public project database** with geographic coordinates and construction status

## Alert System Backend
- **Python-based notification engine** (alert_system.py) for processing subscriptions
- **Twilio integration** for SMS delivery with fallback email support
- **Alert subscription management** with user preferences and delivery tracking

Note: The application operates with hybrid architecture - client-side interface with simulated data plus optional backend services for alerts. Production deployment would integrate real government APIs while maintaining the retro frontend experience.