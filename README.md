# CIVIX - The People's Portal

A retro 1999-style government portal featuring authentic period web technologies and design patterns.

## System Overview

CIVIX is an all-in-one government dashboard designed for low-bandwidth connections and legacy browsers (Netscape 4.0+ and Internet Explorer 5.0+). The portal provides citizens with access to government services, real-time policy information, and civic engagement tools.

## Features

### Core Modules

1. **Landing Page (index.html)**
   - Welcome portal with system requirements
   - Keyboard navigation help
   - Offline status indicator

2. **GovWatch (govwatch.html)**
   - Real-time policy and budget activity feed
   - Auto-refresh functionality (30-second intervals)
   - Category filtering (Budget, Policy, Legislation, Emergency)
   - Activity statistics dashboard

3. **E-Forms (eforms.html)**
   - Multi-step form wizard for government applications
   - Form types: Building permits, business licenses, agricultural subsidies, tax declarations
   - AES-style encryption simulation
   - Print-optimized form summaries
   - Form validation and progress tracking

4. **HealthTrack (healthtrack.html)**
   - Vaccination record lookup by patient ID and birth date
   - Interactive appointment calendar
   - Health alerts and vaccination coverage statistics
   - Appointment booking system

5. **PricePulse (pricepulse.html)**
   - Real-time market pricing for citrus, sugarcane, and electronics
   - Regional filtering and currency conversion
   - Price alerts and trend indicators
   - Historical data charts (ASCII-style)
   - Market index calculations

6. **EduConnect (educonnect.html)**
   - School results lookup by student ID and exam year
   - Scholarship application system with four scholarship types
   - Educational resources and downloadable forms
   - Multi-tab interface for different services

7. **Inbox (inbox.html)**
   - Secure messaging system for official notices
   - Citizen feedback submission
   - Message filtering (unread, official, citizen, urgent)
   - Message composition with encryption

## Technical Specifications

### Browser Compatibility
- **Primary:** Netscape Navigator 4.0+, Internet Explorer 5.0+
- **Display:** Optimized for 800×600 resolution, 256-color displays
- **Bandwidth:** Designed for dial-up connections (56k modem)

### Technology Stack
- **HTML:** XHTML 1.0 Transitional with table-based layouts
- **CSS:** CSS2 with web-safe color palettes (#0066CC, #FFCC00, #FFFFFF)
- **JavaScript:** Vanilla ES3-compatible JavaScript (no frameworks)
- **Caching:** HTML5 AppCache manifest for offline functionality

### Security Features
- AES-style form encryption simulation before data transmission
- Input validation and XSS protection
- Secure message verification for official notices

### Accessibility
- Full keyboard navigation support with access keys
- Screen reader compatibility with proper ARIA labels
- High-contrast design for visual accessibility
- Focus indicators for keyboard users

## Installation and Setup

### Local Development
1. Extract all files to a web server directory
2. Ensure all files maintain the directory structure:
   ```
   /
   ├── index.html
   ├── govwatch.html
   ├── eforms.html
   ├── healthtrack.html
   ├── pricepulse.html
   ├── educonnect.html
   ├── inbox.html
   ├── css/
   │   └── style.css
   ├── js/
   │   └── script.js
   ├── manifest.appcache
   └── README.md
   ```

3. Access via web browser at the server address
4. For offline testing, load pages initially, then disconnect from network

### Server Requirements
- Any web server capable of serving static files
- No server-side processing required
- Recommended: Apache HTTP Server or Netscape Enterprise Server

## Offline Functionality

### AppCache Implementation
The portal uses HTML5 AppCache for offline functionality:
- All core pages and assets are cached locally
- Network resources fallback to cached versions when offline
- Cache updates automatically when manifest timestamp changes
- "Last synced" timestamps show cache status

### Sync Behavior
- **Online:** Real-time data updates with live sync indicators
- **Offline:** Uses cached data with clear offline status display
- **Reconnection:** Automatic sync when network connectivity returns

## User Interface

### Design Principles
- **Retro Aesthetic:** Authentic 1999 web design with CRT-style elements
- **High Contrast:** Web-safe colors for maximum readability
- **Pixel Perfect:** Beveled buttons and drop shadows using CSS borders
- **Fixed Layout:** 800×600 pixel layout for consistent display

### Navigation
- **Access Keys:** Alt+ shortcuts for all major functions
- **Tab Navigation:** Full keyboard accessibility
- **Breadcrumbs:** Clear navigation path indicators
- **Status Indicators:** Real-time sync and loading states

### Visual Elements
- **Icons:** Unicode emoji characters for cross-browser compatibility
- **Loading Spinners:** Animated gear icons for slow connections
- **Progress Bars:** Step-by-step wizards with visual progress
- **Data Tables:** Structured information with sortable columns

## Data Management

### Form Handling
- **Multi-step Wizards:** Progressive disclosure of form fields
- **Validation:** Client-side validation with clear error messages
- **Encryption:** Simulated AES encryption before submission
- **Storage:** Form data persistence across wizard steps

### Data Display
- **Real-time Updates:** Live feeds with auto-refresh options
- **Filtering:** Category and regional filtering capabilities
- **Search:** Record lookup by ID and date parameters
- **Sorting:** Sortable tables for price and statistical data

## Security Considerations

### Data Protection
- Form encryption simulation using XOR cipher with Base64 encoding
- Input sanitization to prevent XSS attacks
- No client-side storage of sensitive information
- Secure message verification indicators

### Access Control
- Patient ID and birth date verification for health records
- Student ID requirements for academic record access
- Official notice verification badges
- Session timeout indicators

## Performance Optimization

### Low-Bandwidth Design
- Minimal use of images (Unicode characters for icons)
- Compressed HTML with table-based layouts
- CSS optimization for 56k modem speeds
- JavaScript minification for faster loading

### Caching Strategy
- Aggressive caching of static assets
- Efficient DOM manipulation
- Minimal HTTP requests
- Progressive enhancement approach

## Browser-Specific Features

### Netscape Navigator
- Full table layout support
- CSS2 property compatibility
- JavaScript 1.3 event handling
- Plugin-free multimedia

### Internet Explorer 5
- ActiveX-free implementation
- VBScript fallback for critical functions
- Conditional CSS for IE-specific rendering
- DOM Level 1 compatibility

## Troubleshooting

### Common Issues
1. **Layout Problems:** Ensure browser supports CSS2 and table layouts
2. **JavaScript Errors:** Check for ES3 compatibility and syntax
3. **Offline Issues:** Verify manifest.appcache MIME type configuration
4. **Font Rendering:** Use web-safe fonts for consistent display

### Browser Configuration
- Enable JavaScript execution
- Allow cookies for session management
- Set security to allow local scripts
- Configure cache size for offline functionality

## Development Guidelines

### Code Standards
- ES3 JavaScript compatibility
- CSS2 property usage only
- XHTML 1.0 Transitional compliance
- Table-based layout implementation

### Testing Procedures
- Cross-browser testing on target browsers
- Low-bandwidth simulation testing
- Keyboard navigation verification
- Offline functionality validation

## Support and Maintenance

### Version Information
- **Version:** 1.0
- **Release Date:** December 15, 1999
- **Compatibility:** Netscape 4.0+, IE 5.0+
- **Last Updated:** December 15, 1999

### Contact Information
For technical support or feature requests, contact your local system administrator or refer to the built-in help documentation accessible via Alt+H shortcut.

---

*CIVIX Portal - Connecting Citizens to Government in the Digital Age*

