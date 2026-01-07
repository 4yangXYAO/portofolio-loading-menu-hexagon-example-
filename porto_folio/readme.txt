========================================================================
PORTO FOLIOWEB
========================================================================

PROJECT DESCRIPTION
------------------
Porto Folioweb is an interactive portfolio website designed with a modern and distinctive user interface (UI). This project emphasizes a hexagon-based navigation system, smooth transition animations, and an immersive user experience enhanced by background music integration.

The website is intended to showcase personal works and projects using a futuristic yet elegant visual style, while still maintaining usability and clarity for users.

KEY FEATURES
------------
1. Interactive Hexagon Navigation Menu  
   The main navigation uses a honeycomb (hexagon) layout. Each hexagon acts as a menu item, allowing users to navigate to sections such as Home, Work, Feedback, Project, and Contact through responsive and interactive elements.

2. Custom Preloader Animation  
   A custom loading animation (Hexagon Loader Grid) is displayed before the main content appears. This preloader improves first impressions and ensures all essential assets are properly loaded.

3. Background Music Player  
   The website includes a compact and stylish background music player. Users can play, pause, or close the player at any time. Music playback begins after the initial user interaction to comply with browser autoplay policies and enhance the overall atmosphere.

4. Smooth Page Transitions  
   Page transitions, particularly when navigating from the main menu to portfolio pages, use smooth fade-in and fade-out effects. This creates a seamless and comfortable navigation experience.

5. Responsive Design  
   The layout is responsive and adapts well to different screen sizes. Typography uses the modern “Inter” font to maintain readability and a clean visual appearance across devices.

TECHNOLOGY STACK
----------------
This project is built using lightweight, standard web technologies without heavy frameworks to ensure performance and simplicity.

1. HTML5  
   - Semantic and structured document layout.

2. CSS3 & SCSS  
   - Modern vanilla CSS for visual styling.  
   - CSS Variables (`:root`) for centralized color and theme management.  
   - Layout implemented using Flexbox and CSS Grid.

3. JavaScript (Vanilla)  
   - Handles UI logic and user interactions.  
   - Controls background music playback using the Audio API.  
   - Manages navigation behavior and transition animations.

FOLDER STRUCTURE
----------------
porto_folioweb/
├── assets/
│   ├── css/
│   │   └── style.css        # Compiled CSS file used by HTML
│   ├── scss/
│   │   └── style.scss       # SCSS source file for development
│   ├── script/
│   │   └── script.js        # Main JavaScript logic
│   ├── images/              # Image assets
│   └── fonts/               # Local font files
│
├── pages/
│   ├── portofolio/
│   │   └── index.html       # Portfolio detail page
│   └── (Other pages)
│
├── index.html               # Main landing page & navigation
└── readme.txt               # Project documentation

HOW TO RUN
----------
1. Preparation  
   Make sure you have a modern web browser such as Chrome, Firefox, Edge, or Safari.

2. Running the Project  
   Open the `index.html` file directly in your browser.

3. Development (Optional)  
   For styling changes, edit `assets/scss/style.scss`.  
   Use a Live Sass Compiler or similar tool to compile it into `assets/css/style.css` so changes are reflected correctly.

DEVELOPER NOTES
---------------
- Ensure CSS and JavaScript paths are correctly referenced when adding new pages.
- Navigation routing can be configured inside `assets/script/script.js` within the `navigationMap` section.
- The loader class has been renamed to `hexagon-loader-grid` for improved semantic clarity.

========================================================================
by Xyao
========================================================================
