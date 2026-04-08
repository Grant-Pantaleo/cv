/*
  ===== SCRIPT.JS =====
  This file contains JavaScript code for interactivity
  
  Think of JavaScript like:
  - HTML = structure (like variables)
  - CSS = appearance (like digitalWrite)
  - JavaScript = behavior (like loop() logic)
  
  JavaScript runs IN THE BROWSER after HTML loads
  Similar to Arduino's loop() but for web pages
*/

// ===== DARK MODE TOGGLE =====

// Get the theme toggle button from HTML
// document.getElementById() = like finding a variable by name
// Similar to Serial.read() but for HTML elements
const themeToggle = document.getElementById('themeToggle');

// Get the html element (root of page)
// This is where we add/remove the "dark-mode" class
const htmlElement = document.documentElement;

/*
  Check for saved theme preference
  localStorage = browser's persistent memory
  Like EEPROM in Arduino - data survives page refresh
*/
const currentTheme = localStorage.getItem('theme') || 'light';
// If no saved theme, default to 'light'

// Apply saved theme on page load
// classList.toggle(className, shouldAdd)
// Similar to digitalWrite(LED, state)
htmlElement.classList.toggle('dark-mode', currentTheme === 'dark');

// Update the icon to match current theme
updateThemeIcon(currentTheme === 'dark');

/*
  Theme toggle event listener
  = When user clicks the button, run this code
  Like attachInterrupt() in Arduino
*/
themeToggle.addEventListener('click', () => {
    // Toggle dark-mode class on/off
    // classList.toggle() = add if not present, remove if present
    const isDarkMode = htmlElement.classList.toggle('dark-mode');
    
    // Set theme variable based on new state
    const theme = isDarkMode ? 'dark' : 'light';
    
    // Save theme choice to browser memory
    // So it persists when user visits again
    localStorage.setItem('theme', theme);
    
    // Update icon to match new theme
    updateThemeIcon(isDarkMode);
});

/*
  Update theme icon function
  Changes moon icon ↔ sun icon based on theme
  Like a function with parameter in C++
*/
function updateThemeIcon(isDarkMode) {
    // Get the icon element inside the button
    const icon = themeToggle.querySelector('i');
    
    // If dark mode is ON, show sun icon
    // Otherwise show moon icon
    if (isDarkMode) {
        // Remove moon class
        icon.classList.remove('fa-moon');
        // Add sun class
        icon.classList.add('fa-sun');
    } else {
        // Remove sun class
        icon.classList.remove('fa-sun');
        // Add moon class
        icon.classList.add('fa-moon');
    }
}

// ===== ACTIVE NAVIGATION LINK =====

/*
  This code highlights which page the user is currently on
  by adding "active" class to the current nav link
*/

// Get all navigation links
// querySelectorAll() = find ALL matching elements
// Similar to for loop over array
const navLinks = document.querySelectorAll('.nav-link');

// Get current page URL
// location.pathname = current page path
// Example: "/projects.html" or "/cv.html"
const currentLocation = location.pathname;

/*
  Loop through each navigation link
  forEach() = for each element, run function
  Like for(int i = 0; i < array.length; i++) in C++
*/
navLinks.forEach(link => {
    // Check if this link matches current page
    // Two conditions:
    // 1. Link path matches current path
    // 2. OR we're on home page and link is index.html
    if (link.getAttribute('href') === currentLocation || 
        (currentLocation === '/' && link.getAttribute('href') === 'index.html')) {
        // Add 'active' class to highlight this link
        link.classList.add('active');
    } else {
        // Remove 'active' class from other links
        link.classList.remove('active');
    }
});

// ===== SCROLL ANIMATIONS =====

/*
  This code adds animation to project cards
  When you scroll down and card becomes visible,
  it fades in and slides up
  
  This uses Intersection Observer API
  = detects when element enters viewport (visible area)
  Like a sensor that triggers when something appears
*/

// Configuration for observer
const observerOptions = {
    // Trigger when 10% of element is visible
    threshold: 0.1,
    // Start detecting 100px before element reaches bottom
    rootMargin: '0px 0px -100px 0px'
};

/*
  Create IntersectionObserver
  This watches for elements entering/leaving viewport
  Like digitalRead(SENSOR_PIN) checking constantly
*/
const observer = new IntersectionObserver((entries) => {
    // entries = list of elements detected by observer
    // Loop through each entry
    entries.forEach(entry => {
        // If element is now visible in viewport
        if (entry.isIntersecting) {
            // Start fade-in animation
            // style.animation = apply animation from CSS
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            
            // Stop watching this element (already animated)
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

/*
  Watch all project cards and highlight cards
  Tell observer to track these elements
  Like pinMode(SENSOR_PIN, INPUT)
*/
document.querySelectorAll('.project-card, .highlight-card').forEach(card => {
    observer.observe(card);
});

// ===== ADD ANIMATION DEFINITION =====

/*
  Create new CSS animation for fade-in effect
  This animation is used by the observer above
*/

// Create a new <style> tag
const style = document.createElement('style');

// Write CSS animation code
style.textContent = `
    /* Animation name: fadeInUp */
    @keyframes fadeInUp {
        /* At 0% (start): invisible and below */
        from {
            opacity: 0;           /* invisible */
            transform: translateY(30px);  /* move down 30px */
        }
        /* At 100% (end): visible and in position */
        to {
            opacity: 1;           /* fully visible */
            transform: translateY(0);     /* back to original position */
        }
    }
`;

// Add the style tag to page <head>
// This makes the animation available on the page
document.head.appendChild(style);

// ===== MOBILE NAVIGATION (Optional) =====

/*
  This is a template if you later add mobile menu
  Currently not used, but here as reference
*/
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Code to close mobile menu goes here
        // Example: mobileMenu.classList.remove('open');
    });
});

// ===== DEBUG LOG =====

/*
  Print message to browser console
  Useful for debugging (F12 to open console)
  Like Serial.println() in Arduino
*/
console.log('Portfolio website loaded successfully!');
