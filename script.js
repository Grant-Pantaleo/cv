
/* ==========================================================
   GRANT PANTALEO | PERSONAL AND PROFESSIONAL PORTFOLIO
   ==========================================================

   FILE:        script.js
   VERSION:     1.0
   LANGUAGE:    JavaScript
   PURPOSE:     Website interactivity and functionality
   HOSTING:     GitHub Pages

   RELATED FILES:

   index.html = Website structure and content.
   style.css  = Website appearance and layout.
   assets/    = Images, documents and other resources.

   ==========================================================
   JAVASCRIPT TERMINOLOGY
   ==========================================================

   const       = A variable that cannot be reassigned.
   let         = A variable that can be reassigned.
   function    = A reusable group of instructions.
   if          = Run instructions when a condition is true.
   else        = Run alternative instructions.
   return      = Exit a function or return a value.
   document    = The currently loaded HTML document.
   window      = The browser window.
   event       = An action such as clicking a button.
   null        = An intentionally absent value.
   true        = A positive Boolean value.
   false       = A negative Boolean value.
   localStorage = Browser storage that remembers information.
   try         = Attempt to execute a group of instructions.
   catch       = Handle an error without stopping the script.
   ===         = Compare two values for strict equality.
   !==         = Compare two values for strict inequality.
   !           = Reverse a Boolean value.
   &&          = Logical AND.
   ||          = Logical OR.

   COMMENTS:

   Double slashes introduce a single-line comment.

   Slash-star and star-slash markers surround longer
   comments, such as this documentation section.

   Comments explain the code but are not executed.

   ========================================================== */


/* ==========================================================
   SECTION 01: STRICT MODE

   Strict mode helps JavaScript detect common programming
   mistakes and prevents certain unsafe coding practices.
   ========================================================== */

"use strict";


/* ==========================================================
   SECTION 02: WEBSITE CONFIGURATION

   Store commonly used settings in one location.

   Object.freeze prevents accidental changes to these
   settings while the website is running.
   ========================================================== */

const CONFIG = Object.freeze({

    // Name used to save the visitor's theme preference.
    themeStorageKey: "gp-portfolio-theme",

    // Default theme when no preference is available.
    defaultTheme: "light",

    // Screen width at which mobile navigation activates.
    // This must match the 768px breakpoint in style.css.
    mobileBreakpoint: 768,

    // Location of the future profile photograph.
    profilePhotoPath: "assets/images/headshot.jpg",

    // Location of the original GP Machine Shop logo.
    logoPath: "assets/images/gp-logo.png",

    // Website owner's name.
    ownerName: "Grant Pantaleo",

    // Current version of this JavaScript file.
    version: "1.0"

});


/* ==========================================================
   SECTION 03: BROWSER STORAGE

   Browser storage allows the website to remember settings
   after a visitor closes or refreshes the page.

   Some browsers restrict storage for privacy reasons.

   These functions handle such restrictions gracefully
   instead of allowing them to break the website.
   ========================================================== */


/**
 * Retrieve a previously saved browser setting.
 *
 * key = The name of the setting to retrieve.
 *
 * Returns the saved value, or null if unavailable.
 */

function readStorage(key) {

    try {

        // Retrieve the requested value from browser storage.
        return window.localStorage.getItem(key);

    } catch (error) {

        // Storage may be unavailable in some browsers.
        // Returning null allows the website to continue.
        return null;

    }

}


/**
 * Save a setting in the visitor's browser.
 *
 * key   = Name of the setting.
 * value = Information to save.
 */

function writeStorage(key, value) {

    try {

        // Save the value for future website visits.
        window.localStorage.setItem(key, value);

    } catch (error) {

        // The website remains functional even if saving fails.
        console.warn("Browser storage is unavailable.");

    }

}


/* ==========================================================
   SECTION 04: LIGHT AND DARK MODE

   This section controls the website's colour theme.

   The actual colours are defined in style.css.

   JavaScript changes the data-theme attribute on the
   HTML element, which activates the corresponding
   CSS colour variables.
   ========================================================== */


/**
 * Check whether a theme name is valid.
 */

function isValidTheme(theme) {

    // Only light and dark are supported.
    return theme === "light" || theme === "dark";

}


/**
 * Detect the visitor's operating system theme.
 */

function getSystemTheme() {

    // Check whether the browser supports theme detection.
    if (typeof window.matchMedia === "function") {

        // Ask the browser whether dark mode is preferred.
        const prefersDark = window.matchMedia(
            "(prefers-color-scheme: dark)"
        ).matches;

        // Return the matching theme.
        return prefersDark ? "dark" : "light";

    }

    // Use the default theme if detection is unavailable.
    return CONFIG.defaultTheme;

}


/**
 * Determine which theme should be used when a page loads.
 *
 * Priority:
 *
 * 1. Previously saved visitor preference.
 * 2. Operating system preference.
 * 3. Default website theme.
 */

function getInitialTheme() {

    // Retrieve the visitor's previously selected theme.
    const savedTheme = readStorage(
        CONFIG.themeStorageKey
    );

    // Use the saved theme if it is valid.
    if (isValidTheme(savedTheme)) {

        return savedTheme;

    }

    // Otherwise, follow the operating system preference.
    return getSystemTheme();

}


/**
 * Apply a theme to the website.
 *
 * theme = Either "light" or "dark".
 *
 * savePreference = Whether the selection should be saved
 *                  for future website visits.
 */

function applyTheme(theme, savePreference = false) {

    // Replace invalid theme names with the default.
    if (!isValidTheme(theme)) {

        theme = CONFIG.defaultTheme;

    }

    // Access the main HTML element.
    const root = document.documentElement;

    // Activate the corresponding CSS colour scheme.
    root.setAttribute("data-theme", theme);

    // Determine whether dark mode is currently active.
    const isDark = theme === "dark";

    // Locate the theme controls in the HTML document.
    const themeButton = document.getElementById(
        "theme-toggle"
    );

    const themeIcon = document.getElementById(
        "theme-icon"
    );

    const themeLabel = document.getElementById(
        "theme-label"
    );

    // Update the theme button if it exists.
    if (themeButton) {

        // Tell assistive technology whether dark mode is active.
        themeButton.setAttribute(
            "aria-pressed",
            String(isDark)
        );

        // Describe what pressing the button will do.
        themeButton.setAttribute(
            "aria-label",
            isDark
                ? "Switch to light mode"
                : "Switch to dark mode"
        );

        // Provide a description when hovering over the button.
        themeButton.title = isDark
            ? "Switch to light mode"
            : "Switch to dark mode";

    }

    // Update the sun or moon symbol.
    if (themeIcon) {

        // A sun indicates that light mode can be activated.
        // A moon indicates that dark mode can be activated.
        themeIcon.textContent = isDark ? "☀" : "☾";

    }

    // Update the visible button text.
    if (themeLabel) {

        themeLabel.textContent = isDark
            ? "Light mode"
            : "Dark mode";

    }

    // Locate the browser theme colour setting.
    const themeColour = document.querySelector(
        'meta[name="theme-color"]'
    );

    // Update the suggested browser interface colour.
    if (themeColour) {

        themeColour.setAttribute(
            "content",
            isDark ? "#202522" : "#004225"
        );

    }

    // Save the theme only when requested.
    if (savePreference) {

        writeStorage(
            CONFIG.themeStorageKey,
            theme
        );

    }

}


/**
 * Switch between light and dark mode.
 *
 * This function runs when the visitor presses the
 * theme button.
 */

function toggleTheme() {

    // Retrieve the currently active theme.
    const currentTheme =
        document.documentElement.getAttribute(
            "data-theme"
        );

    // Select the opposite theme.
    const nextTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    // Apply and remember the new selection.
    applyTheme(nextTheme, true);

}


/**
 * Configure the theme system when the website loads.
 */

function initializeTheme() {

    // Apply the correct initial theme.
    applyTheme(getInitialTheme());

    // Locate the theme button.
    const themeButton = document.getElementById(
        "theme-toggle"
    );

    // Only configure the button if it exists.
    if (themeButton) {

        // Run toggleTheme whenever the button is clicked.
        themeButton.addEventListener(
            "click",
            toggleTheme
        );

        // Remove the HTML hidden attribute.
        themeButton.hidden = false;

    }

    // Stop here if system theme detection is unavailable.
    if (typeof window.matchMedia !== "function") {

        return;

    }

    // Monitor changes to the operating system theme.
    const systemTheme = window.matchMedia(
        "(prefers-color-scheme: dark)"
    );

    // Define what happens when the system theme changes.
    function handleSystemThemeChange(event) {

        // Check whether the visitor selected a custom theme.
        const savedTheme = readStorage(
            CONFIG.themeStorageKey
        );

        // Follow system changes only if no custom theme exists.
        if (!isValidTheme(savedTheme)) {

            applyTheme(
                event.matches ? "dark" : "light"
            );

        }

    }

    // Modern browser support.
    if (typeof systemTheme.addEventListener === "function") {

        systemTheme.addEventListener(
            "change",
            handleSystemThemeChange
        );

    // Compatibility with some older browsers.
    } else if (typeof systemTheme.addListener === "function") {

        systemTheme.addListener(
            handleSystemThemeChange
        );

    }

    // Synchronize theme changes between open website tabs.
    window.addEventListener("storage", function (event) {

        // Only respond to changes in our theme setting.
        // A null key means browser storage was cleared.
        if (
            event.key === CONFIG.themeStorageKey ||
            event.key === null
        ) {

            // Apply the newly saved preference.
            applyTheme(getInitialTheme());

        }

    });

}


/* ==========================================================
   SECTION 05: MOBILE NAVIGATION

   Desktop screens display the full navigation menu.

   Smaller screens display a hamburger button that opens
   and closes the navigation menu.

   The appearance of the menu is controlled by style.css.
   ========================================================== */


/**
 * Determine whether the screen is using the mobile layout.
 */

function isMobileScreen() {

    // Match the same screen width used by the CSS.
    return window.matchMedia(
        "(max-width: " + CONFIG.mobileBreakpoint + "px)"
    ).matches;

}


/**
 * Configure the mobile navigation menu.
 */

function initializeNavigation() {

    // Locate the hamburger button.
    const menuButton = document.getElementById(
        "menu-toggle"
    );

    // Locate the navigation menu.
    const navigation = document.getElementById(
        "main-navigation"
    );

    // Stop safely if either element is missing.
    if (!menuButton || !navigation) {

        return;

    }

    // Locate the icon inside the menu button.
    const menuIcon = menuButton.querySelector("span");


    /* ------------------------------------------------------
       SECTION 05A: OPEN AND CLOSE THE MENU
       ------------------------------------------------------ */

    function setMenuState(isOpen) {

        // Add or remove the CSS class that displays the menu.
        navigation.classList.toggle(
            "is-open",
            isOpen
        );

        // Inform assistive technology of the menu state.
        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        // Describe what pressing the button will do.
        menuButton.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

        // Switch between the hamburger and close symbols.
        if (menuIcon) {

            menuIcon.textContent = isOpen ? "×" : "☰";

        }

    }


    /* ------------------------------------------------------
       SECTION 05B: HAMBURGER BUTTON
       ------------------------------------------------------ */

    menuButton.addEventListener("click", function () {

        // Check whether the navigation menu is open.
        const isOpen = navigation.classList.contains(
            "is-open"
        );

        // Reverse the current menu state.
        setMenuState(!isOpen);

    });


    /* ------------------------------------------------------
       SECTION 05C: CLOSE AFTER SELECTING A LINK
       ------------------------------------------------------ */

    // Locate every hyperlink inside the navigation menu.
    const navigationLinks = navigation.querySelectorAll("a");

    // Configure each navigation link individually.
    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            // Close the menu on mobile devices.
            if (isMobileScreen()) {

                setMenuState(false);

            }

        });

    });


    /* ------------------------------------------------------
       SECTION 05D: ESCAPE KEY SUPPORT

       Pressing Escape closes the mobile menu and returns
       keyboard focus to the hamburger button.
       ------------------------------------------------------ */

    document.addEventListener("keydown", function (event) {

        // Check whether the Escape key was pressed.
        if (event.key === "Escape") {

            // Only close the menu if it is currently open.
            if (navigation.classList.contains("is-open")) {

                setMenuState(false);

                // Return keyboard focus to the menu button.
                menuButton.focus();

            }

        }

    });


    /* ------------------------------------------------------
       SECTION 05E: CLICK OUTSIDE THE MENU

       Clicking elsewhere on the website closes the menu.
       ------------------------------------------------------ */

    document.addEventListener("click", function (event) {

        // Stop if the menu is closed.
        if (!navigation.classList.contains("is-open")) {

            return;

        }

        // Check whether the visitor clicked inside the menu.
        const clickedInsideMenu = navigation.contains(
            event.target
        );

        // Check whether the visitor clicked the menu button.
        const clickedMenuButton = menuButton.contains(
            event.target
        );

        // Close the menu when neither was clicked.
        if (!clickedInsideMenu && !clickedMenuButton) {

            setMenuState(false);

        }

    });


    /* ------------------------------------------------------
       SECTION 05F: SCREEN RESIZING

       Reset the menu when switching from mobile to desktop.
       ------------------------------------------------------ */

    window.addEventListener("resize", function () {

        // Close the mobile menu on larger screens.
        if (!isMobileScreen()) {

            setMenuState(false);

        }

    });


    /* ------------------------------------------------------
       SECTION 05G: ACTIVATE MOBILE NAVIGATION
       ------------------------------------------------------ */

    // Begin with the mobile menu closed.
    setMenuState(false);

    // Allow the hamburger button to become visible.
    menuButton.hidden = false;

    // Tell CSS that interactive navigation is available.
    // Without this class, navigation remains visible.
    document.documentElement.classList.add("js-enabled");

}


/* ==========================================================
   SECTION 06: AUTOMATIC PROFILE PHOTOGRAPH

   The homepage initially displays a GP monogram.

   JavaScript attempts to load your photograph from:

       assets/images/headshot.jpg

   If the photograph exists, it replaces the monogram.

   If the photograph does not exist, the monogram remains.

   This allows you to upload your photograph later without
   needing to modify the HTML, CSS or JavaScript.
   ========================================================== */

function initializeProfilePhoto() {

    // Locate the photograph element.
    const profilePhoto = document.getElementById(
        "profile-photo"
    );

    // Locate the temporary GP monogram.
    const placeholder = document.getElementById(
        "portrait-placeholder"
    );

    // Stop if the current page does not contain a photograph.
    if (!profilePhoto || !placeholder) {

        return;

    }

    // Retrieve the image path from the HTML data-src attribute.
    // Use the configuration path if none was specified.
    const photoPath =
        profilePhoto.dataset.src ||
        CONFIG.profilePhotoPath;

    // Create a function that displays the photograph.
    function showPhoto() {

        // Hide the temporary GP monogram.
        placeholder.hidden = true;

        // Display the successfully loaded photograph.
        profilePhoto.hidden = false;

    }

    // Create a function that displays the GP monogram.
    function showPlaceholder() {

        // Hide the unavailable photograph.
        profilePhoto.hidden = true;

        // Keep the GP monogram visible.
        placeholder.hidden = false;

    }

    // Display the photograph after it loads successfully.
    profilePhoto.addEventListener(
        "load",
        showPhoto
    );

    // Display the monogram if the photograph cannot load.
    profilePhoto.addEventListener(
        "error",
        showPlaceholder
    );

    // Begin loading the photograph.
    profilePhoto.src = photoPath;

    // Handle photographs already available in browser cache.
    if (
        profilePhoto.complete &&
        profilePhoto.naturalWidth > 0
    ) {

        showPhoto();

    }

}


/* ==========================================================
   SECTION 07: GP MACHINE SHOP LOGO

   The original logo will eventually be stored at:

       assets/images/gp-logo.png

   Until the logo is uploaded, broken images are hidden.

   The website owner's name remains visible and continues
   to act as the homepage link.
   ========================================================== */

function initializeLogos() {

    // Locate the header and footer logo images.
    const logos = document.querySelectorAll(
        ".brand-logo, .footer-logo"
    );

    // Configure each logo individually.
    logos.forEach(function (logo) {

        // Use the standard logo path if no path was provided.
        if (!logo.getAttribute("src")) {

            logo.src = CONFIG.logoPath;

        }

        // Hide the logo if the image cannot be loaded.
        function hideBrokenLogo() {

            logo.hidden = true;

        }

        // Display the logo when it loads successfully.
        function showLogo() {

            logo.hidden = false;

        }

        // Monitor successful image loading.
        logo.addEventListener("load", showLogo);

        // Monitor unsuccessful image loading.
        logo.addEventListener("error", hideBrokenLogo);

        // Handle images that finished loading before this
        // JavaScript function was executed.
        if (logo.complete) {

            if (logo.naturalWidth === 0) {

                hideBrokenLogo();

            } else {

                showLogo();

            }

        }

    });

}


/* ==========================================================
   SECTION 08: AUTOMATIC COPYRIGHT YEAR

   Update the copyright year using the visitor's device date.

   This removes the need to manually edit every website
   footer at the beginning of each new year.
   ========================================================== */

function initializeCopyrightYear() {

    // Retrieve the current calendar year.
    const currentYear = new Date().getFullYear();

    // Locate all elements used to display the copyright year.
    const yearElements = document.querySelectorAll(
        "#current-year, .current-year"
    );

    // Update each copyright year element.
    yearElements.forEach(function (element) {

        element.textContent = String(currentYear);

    });

}


/* ==========================================================
   SECTION 09: ACTIVE NAVIGATION LINKS

   Highlight the navigation link corresponding to the
   page that the visitor is currently viewing.

   This also provides a backup if aria-current was
   accidentally omitted from a future HTML page.
   ========================================================== */

function initializeActiveNavigation() {

    // Retrieve the current website address.
    const currentURL = new URL(window.location.href);

    // Retrieve the current page path.
    let currentPath = currentURL.pathname;

    // Treat a directory address as its index.html page.
    if (currentPath.endsWith("/")) {

        currentPath += "index.html";

    }

    // Locate all main navigation links.
    const links = document.querySelectorAll(
        ".main-navigation a"
    );

    // Examine each navigation link.
    links.forEach(function (link) {

        // Retrieve the link's complete address.
        const linkURL = new URL(
            link.href,
            window.location.href
        );

        // Retrieve the destination page path.
        let linkPath = linkURL.pathname;

        // Treat directory addresses as index.html pages.
        if (linkPath.endsWith("/")) {

            linkPath += "index.html";

        }

        // Compare the link with the current page.
        const isCurrentPage =
            linkURL.origin === currentURL.origin &&
            linkPath === currentPath;

        // Highlight the matching navigation link.
        if (isCurrentPage) {

            link.setAttribute(
                "aria-current",
                "page"
            );

        } else {

            // Remove the highlight from other pages.
            link.removeAttribute("aria-current");

        }

    });

}


/* ==========================================================
   SECTION 10: RETURN TO TOP

   The footer contains a Back to Top link.

   JavaScript makes this link scroll to the beginning
   of the document while respecting accessibility settings.
   ========================================================== */

function initializeBackToTop() {

    // Locate all Back to Top links.
    const links = document.querySelectorAll(
        ".back-to-top"
    );

    // Configure each link.
    links.forEach(function (link) {

        link.addEventListener("click", function (event) {

            // Prevent the link's normal navigation behaviour.
            event.preventDefault();

            // Check whether the visitor prefers less animation.
            const reduceMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

            // Scroll to the top of the document.
            window.scrollTo({

                // Vertical scroll position.
                top: 0,

                // Horizontal scroll position.
                left: 0,

                // Disable animation when reduced motion is set.
                behavior: reduceMotion ? "instant" : "smooth"

            });

        });

    });

}


/* ==========================================================
   SECTION 11: FUTURE CALCULATORS AND CHARTS

   These functions are reserved for future website features.

   Calculators may include:

   - Machining spindle speed
   - Cutting feed rates
   - Unit conversions
   - Electrical calculations
   - Mechanical calculations

   Charts may include:

   - Drill size references
   - Thread dimensions
   - Material properties
   - Engineering reference data

   These features will be implemented when their respective
   website pages are developed.

   No calculations are performed by these functions yet.
   ========================================================== */


/**
 * Initialize future interactive calculators.
 */

function initializeCalculators() {

    // Reserved for the Calculators page.

}


/**
 * Initialize future interactive charts.
 */

function initializeCharts() {

    // Reserved for the Charts page.

}


/* ==========================================================
   SECTION 12: SAFE FEATURE INITIALIZATION

   Each website feature is initialized independently.

   If one feature encounters an unexpected error, the
   remaining features can still continue loading.

   Errors are reported in the browser's developer console.
   ========================================================== */

function initializeFeature(name, initializer) {

    try {

        // Attempt to start the requested feature.
        initializer();

    } catch (error) {

        // Report the error without stopping other features.
        console.error(
            "GP Portfolio: Failed to initialize " + name,
            error
        );

    }

}


/* ==========================================================
   SECTION 13: MAIN WEBSITE INITIALIZATION

   This is the main startup function.

   It calls the individual functions defined above.

   The order is intentional:

   1. Apply the colour theme.
   2. Configure navigation.
   3. Highlight the current page.
   4. Load the profile photograph.
   5. Configure the logo.
   6. Update the copyright year.
   7. Configure Back to Top links.
   8. Prepare calculators and charts.
   ========================================================== */

function initializeWebsite() {

    // Configure light and dark mode.
    initializeFeature(
        "colour theme",
        initializeTheme
    );

    // Configure mobile navigation.
    initializeFeature(
        "mobile navigation",
        initializeNavigation
    );

    // Highlight the currently active navigation link.
    initializeFeature(
        "active navigation",
        initializeActiveNavigation
    );

    // Load the profile photograph if available.
    initializeFeature(
        "profile photograph",
        initializeProfilePhoto
    );

    // Configure the GP Machine Shop logo.
    initializeFeature(
        "website logos",
        initializeLogos
    );

    // Update the footer copyright year.
    initializeFeature(
        "copyright year",
        initializeCopyrightYear
    );

    // Configure the Back to Top functionality.
    initializeFeature(
        "back to top",
        initializeBackToTop
    );

    // Prepare future calculator functionality.
    initializeFeature(
        "calculators",
        initializeCalculators
    );

    // Prepare future chart functionality.
    initializeFeature(
        "charts",
        initializeCharts
    );

    // Display a startup message in the developer console.
    // This message is not visible on the website itself.
    console.info(
        CONFIG.ownerName +
        " | Portfolio JavaScript Version " +
        CONFIG.version +
        " | Initialization complete."
    );

}


/* ==========================================================
   SECTION 14: START THE WEBSITE

   JavaScript must wait until the HTML document is ready.

   Otherwise, it may attempt to access buttons or images
   that have not been loaded yet.
   ========================================================== */

// Check whether the HTML document is still loading.
if (document.readyState === "loading") {

    // Wait until the HTML document has finished loading.
    document.addEventListener(
        "DOMContentLoaded",
        initializeWebsite,
        { once: true }
    );

} else {

    // Start immediately if the document is already ready.
    initializeWebsite();

}


/* ==========================================================
   END OF FILE: script.js
   ========================================================== */
