
<!-- ==========================================================
     GRANT PANTALEO | GP MACHINE SHOP
     ==========================================================

     FILE:        README.md
     VERSION:     1.0
     LANGUAGE:    Markdown
     PURPOSE:     Repository documentation
     HOSTING:     GitHub Pages

     This README documents the architecture, functionality,
     design standards and maintenance of the website.

     Markdown syntax:

     #       = Main heading
     ##      = Section heading
     ###     = Subsection heading
     **text** = Bold text
     -       = Bullet point
     - [ ]   = Incomplete checklist item
     - [x]   = Completed checklist item
     ---     = Horizontal divider

     HTML comments like this one are not displayed in the
     rendered GitHub README.

     ========================================================== -->


<!-- ==========================================================
     SECTION 01: REPOSITORY INTRODUCTION
     ========================================================== -->

<div align="center">

    <!-- Original GP Machine Shop logo. -->

    <img src="assets/images/gp-logo.png"
         alt="GP Machine Shop Logo"
         width="150">

    <h1>Grant Pantaleo</h1>

    <h3>Personal & Professional Portfolio</h3>

    <p>
        GP Machine Shop | Technical Resources |
        Industrial Trades & Engineering
    </p>

    <p>
        <a href="https://grant-pantaleo.github.io/">
            Visit Live Website
        </a>
        |
        <a href="https://www.linkedin.com/in/guilherme-grant-pantaleo/">
            LinkedIn
        </a>
    </p>

</div>

---

<!-- Static technology badges.
     These describe the website's technology rather than
     claiming that deployment or automated tests have passed. -->

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosting-GitHub%20Pages-181717?logo=github)
![Version](https://img.shields.io/badge/Version-1.0-004225)
![Theme](https://img.shields.io/badge/Theme-British%20Racing%20Green-004225)

---

## 1. About This Website

This repository contains the source code for Grant Pantaleo's
personal and professional portfolio.

The website provides a central platform for presenting:

- Academic qualifications.
- Professional certifications.
- Personal technical projects.
- Leadership experience.
- Awards and accomplishments.
- Community service.
- Technical skills.
- Professional connections.

In addition to serving as a personal portfolio, the website
provides engineering calculators and technical reference
materials under the GP Machine Shop branding.

The technical resources focus on machining, manufacturing,
mechanical systems, electrical systems, hydraulics,
industrial instrumentation and networking.

The website is designed to operate as a static website
without requiring a dedicated backend server.


<!-- ==========================================================
     SECTION 02: LIVE WEBSITE
     ========================================================== -->

## 2. Live Website

**Website address:**

https://grant-pantaleo.github.io/cv

**Hosting platform:** GitHub Pages

**Deployment method:** Static files from the main branch.

**Repository owner:** Grant-Pantaleo

**Public location:** Mississauga, Ontario, Canada.

<!-- Update the website address throughout this README if
     the repository name or custom domain changes. -->


<!-- ==========================================================
     SECTION 03: WEBSITE FEATURES
     ========================================================== -->

## 3. Website Features

### Professional Portfolio

- Responsive homepage.
- Professional introduction.
- Academic background.
- Technical interests.
- Personal project portfolio.
- Professional certification records.
- Achievement timeline.
- Community service records.
- Online curriculum vitae.
- Social media and professional contact links.

### Technical Resources

- Eleven engineering calculators.
- Forty-three technical reference topics.
- Searchable technical tables.
- Category-based chart filtering.
- Expandable reference sections.
- Interactive thermocouple comparison graph.
- Interactive resistor colour code calculator.
- Gauge block stack calculator.
- Multi-operation machining time estimator.
- Optional authorized PDF references.

### User Interface

- British Racing Green branding.
- Champagne gold accents.
- Light and dark colour themes.
- Persistent theme preference.
- Responsive navigation menu.
- Mobile-friendly layouts.
- Original GP Machine Shop logo.
- Keyboard accessibility features.
- Printable technical references.
- Browser-based C.V. PDF export.

### Technical Architecture

- HTML5.
- CSS3.
- Vanilla JavaScript.
- Inline SVG technical illustrations.
- Browser local storage for theme preferences.
- No required JavaScript frameworks.
- No required database.
- No required paid API.
- No required backend server.


<!-- ==========================================================
     SECTION 04: WEBSITE PAGES
     ========================================================== -->

## 4. Website Pages

| Page | Filename | Purpose |
|---|---|---|
| Home | `index.html` | Introduction and portfolio directory |
| Projects | `projects.html` | Personal and academic technical projects |
| Calculators | `calculators.html` | Interactive engineering calculators |
| Charts | `charts.html` | Technical reference library |
| Certifications | `certifications.html` | Professional qualifications and safety training |
| Achievements | `achievements.html` | Awards, milestones and volunteer work |
| C.V. | `cv.html` | Online and printable curriculum vitae |
| Socials | `socials.html` | Social media profiles and professional inquiries |

All pages are intended to share a consistent navigation
header, footer, colour scheme and theme preference.


<!-- ==========================================================
     SECTION 05: WEBSITE ARCHITECTURE
     ========================================================== -->

## 5. Website Architecture

### 5.1 Repository Structure

The following represents the planned repository structure.

Optional assets may not yet exist.

```text
grant-pantaleo.github.io/
│
├── index.html
├── projects.html
├── calculators.html
├── charts.html
├── certifications.html
├── achievements.html
├── cv.html
├── socials.html
│
├── style.css
├── script.js
│
├── assets/
│   │
│   ├── images/
│   │   ├── gp-logo.png
│   │   └── headshot.jpg
│   │
│   ├── projects/
│   │   ├── rc-airplane.jpg
│   │   ├── electric-bicycle.jpg
│   │   ├── fm-radio.jpg
│   │   ├── vex-robotics.jpg
│   │   └── line-following-robot.jpg
│   │
│   ├── certifications/
│   │   ├── working-at-heights.pdf
│   │   ├── first-aid-cpr.pdf
│   │   └── bronze-medallion.pdf
│   │
│   ├── achievements/
│   │   ├── millwright-graduation.jpg
│   │   ├── pcss-graduation.jpg
│   │   ├── vex-provincials.jpg
│   │   ├── best-senior-nco.jpg
│   │   ├── top-uniform.jpg
│   │   └── esprit-de-corps.jpg
│   │
│   ├── documents/
│   │   └── grant-pantaleo-cv.pdf
│   │
│   ├── references/
│   │   ├── machining/
│   │   ├── mechanical/
│   │   ├── networking/
│   │   │
│   │   ├── electrical/
│   │   │   └── digikey-charts.pdf
│   │   │
│   │   ├── hydraulics/
│   │   │   ├── hydraulic-fitting-guide.pdf
│   │   │   ├── jic.pdf
│   │   │   ├── npt.pdf
│   │   │   ├── orfs.pdf
│   │   │   ├── sae.pdf
│   │   │   └── thread-guide.pdf
│   │   │
│   │   └── instrumentation/
│   │       ├── type-j.pdf
│   │       ├── type-k.pdf
│   │       ├── type-t.pdf
│   │       └── pid-symbols.pdf
│   │
│   └── socials/
│       ├── linkedin-preview.jpg
│       ├── youtube-preview.jpg
│       ├── instagram-preview.jpg
│       └── project-photo-01.jpg
│
├── README.md
├── LICENSE
└── .gitignore
```

Empty asset directories may contain `.gitkeep` files
until actual photographs or documents are uploaded.

Third-party PDF files are optional and must not be uploaded
unless public redistribution is permitted.


### 5.2 Shared Stylesheet

**File:** `style.css`

The shared stylesheet controls:

- Website colours.
- Typography.
- Navigation layout.
- Page spacing.
- Responsive grids.
- Buttons and hyperlinks.
- Portfolio cards.
- Form fields.
- Technical tables.
- Light and dark themes.
- Accessibility styling.
- Responsive screen layouts.
- General print appearance.

Individual pages may contain additional CSS for specialized
features, including calculators, charts and C.V. printing.


### 5.3 Shared JavaScript

**File:** `script.js`

The shared JavaScript provides:

- Theme initialization.
- Light and dark mode switching.
- Persistent theme preferences.
- Mobile navigation controls.
- Active navigation identification.
- Homepage photograph detection.
- Missing logo handling.
- Automatic copyright year updates.
- Back-to-top functionality.

The engineering calculator and technical chart pages contain
additional JavaScript specific to their functionality.

All calculator computations are performed locally in the
visitor's browser.


<!-- ==========================================================
     SECTION 06: DESIGN SYSTEM
     ========================================================== -->

## 6. Design System

### 6.1 Brand Identity

The website is presented under the personal portfolio
and GP Machine Shop branding.

The original GP Machine Shop logo is retained as the
primary graphic identity.

The design is intended to communicate:

- Precision.
- Professionalism.
- Technical competence.
- Mechanical craftsmanship.
- Industrial heritage.
- Engineering and manufacturing interests.


### 6.2 Colour Palette

| Colour | HEX | RGB | Intended Use |
|---|---|---|---|
| British Racing Green | `#004225` | 0, 66, 37 | Primary branding |
| Deep Forest Green | `#002B19` | 0, 43, 25 | Dark green backgrounds |
| Champagne Gold | `#C5A572` | 197, 165, 114 | Decorative accents |
| Warm Ivory | `#F5F3EA` | 245, 243, 234 | Light backgrounds |
| Sage Green | `#A3B5A6` | 163, 181, 166 | Secondary accents |
| Charcoal | `#202522` | 32, 37, 34 | Dark backgrounds and text |
| White | `#FFFFFF` | 255, 255, 255 | Document and card surfaces |

<!-- Decorative colour preview images.
     The README uses the external Shields.io service
     for these visual samples. -->

![British Racing Green](https://img.shields.io/badge/British_Racing_Green-004225?style=for-the-badge)
![Deep Forest](https://img.shields.io/badge/Deep_Forest-002B19?style=for-the-badge)
![Champagne Gold](https://img.shields.io/badge/Champagne_Gold-C5A572?style=for-the-badge)
![Warm Ivory](https://img.shields.io/badge/Warm_Ivory-F5F3EA?style=for-the-badge)
![Sage Green](https://img.shields.io/badge/Sage_Green-A3B5A6?style=for-the-badge)
![Charcoal](https://img.shields.io/badge/Charcoal-202522?style=for-the-badge)


### 6.3 Typography

| Application | Preferred Font |
|---|---|
| Major headings | Georgia |
| Body text | Segoe UI |
| Technical measurements | Consolas |
| Printed C.V. | Arial |

System fonts are used to reduce external dependencies.

Fallback fonts allow the website to operate across different
operating systems and browsers.


### 6.4 Light and Dark Mode

The website uses CSS custom properties to control
theme-dependent colours.

JavaScript applies the selected theme to the HTML element.

The theme preference is stored using browser local storage.

Storage key:

```text
gp-portfolio-theme
```

Supported values:

```text
light
dark
```

Where browser storage is available, the selected theme
persists across website pages and browsing sessions.

If no saved preference exists, the website can use the
visitor's operating system colour preference.


### 6.5 Logo

Primary logo path:

```text
assets/images/gp-logo.png
```

The logo is used for:

- Website navigation branding.
- Homepage navigation link.
- Footer branding.
- Browser tab favicon.

The original logo should not be replaced without the
repository owner's approval.


<!-- ==========================================================
     SECTION 07: ENGINEERING CALCULATORS
     ========================================================== -->

## 7. Engineering Calculators

The Calculators page contains eleven technical tools.

### 7.1 Machining and Metrology

| No. | Calculator | Function |
|---|---|---|
| 01 | Spindle Speed | Calculate spindle RPM |
| 02 | Cutting Speed | Calculate SFM and m/min |
| 03 | Milling Feed Rate | Calculate linear feed rate |
| 04 | Metric and Imperial Conversion | Convert length measurements |
| 05 | Gauge Block Stack | Find exact nominal block combinations |
| 06 | Machine Project Time | Estimate total machining duration |

### 7.2 Mechanical

| No. | Calculator | Function |
|---|---|---|
| 07 | Gear Ratio | Calculate ratio, speed and torque |

### 7.3 Electrical and Electronics

| No. | Calculator | Function |
|---|---|---|
| 08 | Ohm's Law and Power | Calculate voltage, current, resistance and power |
| 09 | Battery Runtime | Estimate battery operating duration |
| 10 | Resistor Colour Code | Identify four-band and five-band resistors |

### 7.4 General

| No. | Calculator | Function |
|---|---|---|
| 11 | Fraction Conversion | Convert fractional, decimal and metric dimensions |


### 7.5 Core Machining Formulas

Imperial spindle speed:

$$
N = \frac{12V}{\pi D}
$$

Metric spindle speed:

$$
N = \frac{1000V_c}{\pi D}
$$

Milling feed rate:

$$
F = N z f_z
$$

Where:

- N = spindle speed in RPM.
- V = cutting speed in surface feet per minute.
- Vc = cutting speed in metres per minute.
- D = diameter in the corresponding measurement system.
- F = linear feed rate.
- z = number of cutting teeth or flutes.
- fz = chip load per tooth.


### 7.6 Machine Project Time Estimator

The machine project time estimator supports multiple
machining operations.

Supported feed calculation methods:

- Milling feed per tooth.
- Turning or drilling feed per revolution.
- Direct linear feed rate.

Additional time allowances include:

- Machine setup.
- Tool changes.
- Part handling.
- Breaks.
- Additional contingency percentage.

The total project time is calculated using:

$$
T_{total} = (T_{cutting} + T_{overhead})(1 + C)
$$

Where:

- Tcutting = total calculated cutting time.
- Toverhead = combined non-cutting time allowances.
- C = additional contingency expressed as a decimal.

Default allowances:

| Parameter | Default |
|---|---|
| Setup time | 20 minutes |
| Tool change | 2 minutes per change |
| Part handling | 2 minutes per part |
| Break time | 15 minutes total |
| Contingency | 15 percent |

All allowances are adjustable.

These estimates do not automatically account for every
machine movement, inspection or operational delay.

Actual recorded production times should be used to refine
future estimates.


### 7.7 Gauge Block Calculator

The gauge block calculator searches an editable inventory
for an exact nominal measurement combination.

Features:

- Imperial and metric measurements.
- Custom block inventory.
- Minimum-block search.
- Prevention of individual block reuse.
- Adjustable maximum stack size.
- Six decimal places of input precision.
- Bounded search to limit browser processing.

The included inventories are illustrative and may not
correspond to a commercially available gauge block set.

Actual dimensional accuracy depends on block calibration,
temperature, condition and measurement procedures.


### 7.8 Electrical Formulas

Ohm's law:

$$
V = IR
$$

Electrical power:

$$
P = VI
$$

Additional power relationships:

$$
P = I^2R
$$

$$
P = \frac{V^2}{R}
$$

The electrical calculator supports all six independent
pairs of positive known electrical quantities for a
resistive circuit.


<!-- ==========================================================
     SECTION 08: TECHNICAL REFERENCE LIBRARY
     ========================================================== -->

## 8. Technical Reference Library

The Charts page contains forty-three reference topics
organized into six technical disciplines.

### 8.1 Machining and Metrology

1. Fractional, decimal and metric equivalency.
2. Number, letter and fractional drill sizes.
3. UNC and UNF tap drill sizes.
4. Metric tap drill sizes.
5. Cutting speed reference.
6. Surface finish and roughness.
7. Gauge blocks and wringing.
8. Machining formulas.
9. Fits and tolerances.

### 8.2 Mechanical

10. Metric and imperial fasteners.
11. Bearing identification.
12. Gear terminology and formulas.
13. Thread pitch identification.
14. Key and keyway dimensions.

### 8.3 Hydraulics and Pneumatics

15. JIC 37-degree flare fittings.
16. NPT tapered pipe fittings.
17. SAE O-ring boss fittings.
18. O-ring face seal fittings.
19. BSPP and BSPT fittings.
20. Hydraulic fitting torque references.
21. Dash size conversion.
22. Thread identification and comparison.
23. Swagelok tube fitting reference.
24. Hydraulic and pneumatic symbols.

### 8.4 Electrical and Electronics

25. Ohm's law formula wheel.
26. Electrical power formulas.
27. Resistor colour codes.
28. AWG wire sizes.
29. Electrical schematic symbols.
30. Metric electrical prefixes.

### 8.5 Industrial Instrumentation and Controls

31. Type J thermocouple reference table.
32. Type K thermocouple reference table.
33. Type T thermocouple reference table.
34. Interactive thermocouple comparison graph.
35. P&ID instrument identification.
36. P&ID valve symbols.
37. P&ID actuator symbols.
38. P&ID signal and supply symbols.
39. 4–20 mA instrumentation reference.

### 8.6 Networking

40. RJ45 T568A wiring.
41. RJ45 T568B wiring.
42. Ethernet cable categories.
43. Power over Ethernet standards.


### 8.7 Reference Documents

The following publications form part of the development
reference collection.

| Document | Organization or Source |
|---|---|
| Electrical formula and resistor charts | DigiKey |
| Hydraulic Hose & Pipe Fitting Guides | Hydraulic reference publication |
| JIC fitting guide | Surplus Center |
| NPT fitting guide | Surplus Center |
| ORFS fitting guide | Surplus Center |
| SAE O-ring fitting guide | Surplus Center |
| Tube Fitter's Manual | Swagelok |
| Thread Guide | Checkfluid |
| Type J thermocouple table | Supplied reference table |
| Type K thermocouple table | Supplied reference table |
| Type T thermocouple table | Supplied reference table |
| P&ID Symbols | Projectmaterials |

Official Swagelok technical reference:

https://www.swagelok.com/TFM

Additional machining, mechanical, electrical and networking
references are presented as general educational material.

Third-party documentation remains subject to its
respective copyright and licensing requirements.


### 8.8 Thermocouple Reference Limitations

The current thermocouple implementation uses selected
temperature-to-voltage reference points.

The interactive graph estimates intermediate voltages
using linear interpolation.

Reference junction temperature:

```text
0 degrees Celsius
```

The graph is intended for educational comparison.

It is not a substitute for complete reference tables,
approved instrument calibration functions or cold-junction
compensation.


### 8.9 Technical Reference Verification

Technical references may be incomplete, approximate
or specific to a particular manufacturer.

Before using a reference in an actual industrial
application, verify it against:

- Equipment manuals.
- Manufacturer specifications.
- Applicable engineering standards.
- Material specifications.
- Workplace safety procedures.
- Applicable electrical and mechanical codes.


<!-- ==========================================================
     SECTION 09: ASSET MANAGEMENT
     ========================================================== -->

## 9. Asset Management

All website images and supporting documents are stored
inside the `assets/` directory.

### 9.1 File Naming Conventions

Use:

- Lowercase letters.
- Hyphens between words.
- Descriptive filenames.
- Correct file extensions.
- Consistent directory names.

Recommended example:

```text
electric-bicycle.jpg
```

Avoid:

```text
Electric Bicycle Final NEW (2).JPG
```

GitHub Pages file paths are case-sensitive.


### 9.2 Recommended Image Standards

| Asset | Format | Resolution | Target File Size |
|---|---|---|---|
| GP logo | PNG | 512 × 512 | Under 250 KB |
| Headshot | JPG | 800 × 1000 | Under 500 KB |
| Project photograph | JPG | 1600 × 1000 | Under 500 KB |
| Achievement photograph | JPG | 1600 × 1200 | Under 500 KB |
| Social profile preview | JPG | 1280 × 720 | Under 300 KB |
| Gallery photograph | JPG | 1080 × 1080 | Under 500 KB |
| Technical illustration | SVG or PNG | As required | As required |

These dimensions are recommendations.

Technical drawings should retain enough resolution
to remain legible.


### 9.3 Homepage Headshot

Expected file:

```text
assets/images/headshot.jpg
```

The homepage is designed to detect the photograph
when it becomes available.

If the photograph is unavailable, the website uses
its existing placeholder.


### 9.4 Project Photographs

Project photographs are stored in:

```text
assets/projects/
```

After uploading a photograph:

1. Open `projects.html`.
2. Locate the corresponding project card.
3. Uncomment its image element.
4. Confirm the filename and image path.
5. Remove the photograph-pending placeholder.
6. Commit the changes.


### 9.5 Certification Documents

Certification documents are stored in:

```text
assets/certifications/
```

Only upload appropriately redacted documents.

Never upload a driver's licence or unredacted
personal identification document.


### 9.6 Public C.V. Documents

Optional downloadable public C.V.:

```text
assets/documents/grant-pantaleo-cv.pdf
```

The downloadable document must be reviewed for
private information before publication.

The existing online C.V. can also be printed or
saved as a PDF directly through the browser.


### 9.7 Technical Reference PDFs

Authorized reference PDFs are stored in:

```text
assets/references/
```

The reference configuration in `charts.html` contains
a localEnabled property for each document.

Disabled example:

```javascript
localEnabled: false
```

Enabled example:

```javascript
localEnabled: true
```

Only enable a document after:

1. Confirming redistribution permission.
2. Uploading the authorized file.
3. Checking the exact filename and directory.
4. Testing the viewing and downloading links.

The Swagelok Tube Fitter's Manual is linked
externally rather than hosted in this repository.


<!-- ==========================================================
     SECTION 10: WEBSITE MAINTENANCE
     ========================================================== -->

## 10. Website Maintenance

### 10.1 Updating Personal Information

When updating public personal information, review:

```text
index.html
cv.html
socials.html
```

Also review the shared header and footer of every
website page if the displayed name, location or
professional contact information changes.


### 10.2 Adding Academic Qualifications

Review the following files:

```text
index.html
achievements.html
cv.html
```

Update:

- Institution name.
- Qualification title.
- Completion date.
- Confirmed academic distinctions.
- Relevant technical experience.
- Achievement statistics.

Only publish completed or otherwise accurately
described qualifications.


### 10.3 Adding a New Project

1. Open `projects.html`.
2. Locate the project grid.
3. Copy an existing project article.
4. Assign a unique HTML ID.
5. Update the project name and category.
6. Add an accurate project description.
7. Include confirmed technical specifications.
8. Upload approved project photographs.
9. Test the expanded project details.
10. Commit the changes.

Update `cv.html` if the project is relevant to
the public curriculum vitae.


### 10.4 Adding a Certification

1. Open `certifications.html`.
2. Locate the appropriate certification category.
3. Copy an existing certification card.
4. Update the qualification name.
5. Enter the verified issuing organization.
6. Enter the completion date.
7. Enter a verified expiry date where applicable.
8. Add optional redacted documentation.
9. Update `cv.html`.
10. Commit the changes.

Do not assume that a qualification is currently
valid solely because its original issue date is known.


### 10.5 Adding an Achievement

1. Open `achievements.html`.
2. Add the accomplishment to the timeline.
3. Add it to the appropriate achievement category.
4. Update summary statistics where applicable.
5. Add optional photographs.
6. Update `cv.html` if relevant.
7. Commit the changes.


### 10.6 Adding a Calculator

1. Open `calculators.html`.
2. Create a new calculator card.
3. Add uniquely identified form fields.
4. Implement the calculation function.
5. Validate numerical input.
6. Handle invalid and unsupported values.
7. Display units clearly.
8. Add a formula reference.
9. Test known input and output combinations.
10. Update the calculator inventory in this README.

All calculation functions should remain independent
of paid external services.


### 10.7 Adding a Technical Reference

1. Open `charts.html`.
2. Locate the appropriate reference array.
3. Add a new reference entry.
4. Provide a title and description.
5. Add the technical table or illustration.
6. Include appropriate source attribution.
7. Verify technical accuracy.
8. Update the reference topic count.
9. Test search and category filtering.
10. Update this README.


### 10.8 Updating Social Media

Social media profiles are maintained in:

```text
socials.html
```

Update profile URLs only after confirming that
the accounts are intended for public access.

Optional content includes:

- LinkedIn profile screenshots.
- YouTube video embeds.
- Instagram profile screenshots.
- Locally hosted photograph galleries.
- Public professional email links.

Do not publish private account information or
credentials in the HTML or JavaScript source.


### 10.9 Updating Shared Navigation

The navigation header is repeated in each HTML page.

When adding a new website page:

1. Update the navigation links in every HTML file.
2. Mark the appropriate link with aria-current="page".
3. Review the mobile navigation behaviour.
4. Update relevant footer links.
5. Update the website directory on the homepage.
6. Update this README.

Maintain consistent element IDs for the shared
navigation and theme JavaScript.


<!-- ==========================================================
     SECTION 11: GITHUB PAGES DEPLOYMENT
     ========================================================== -->

## 11. GitHub Pages Deployment

### 11.1 Repository Configuration

Intended repository name:

```text
grant-pantaleo.github.io
```

Intended branch:

```text
main
```

Intended publishing directory:

```text
/ (root)
```


### 11.2 Enable GitHub Pages

1. Open the GitHub repository.
2. Select Settings.
3. Select Pages.
4. Locate Build and deployment.
5. Select Deploy from a branch.
6. Select the main branch.
7. Select / (root).
8. Save the settings.
9. Check the deployment status.

The website does not require a custom build process.


### 11.3 HTTPS

The website should be accessed using HTTPS.

Enable Enforce HTTPS in the GitHub Pages settings
when the option is available.


### 11.4 Updating the Live Website

After editing repository files:

1. Review the changes.
2. Enter a descriptive commit message.
3. Commit to the configured deployment branch.
4. Check the GitHub Pages deployment.
5. Open the updated website.
6. Test the modified functionality.

Browser caching may temporarily display an
earlier version of the website.


### 11.5 Custom Domains

A custom domain is not required.

The default GitHub Pages address provides hosting
without requiring a separately purchased domain.

If a custom domain is configured in the future,
update the website URLs and repository documentation.


<!-- ==========================================================
     SECTION 12: LOCAL DEVELOPMENT
     ========================================================== -->

## 12. Local Development

The website can be developed directly through the
GitHub browser interface or on a local computer.

### 12.1 GitHub Browser Editor

For straightforward changes:

1. Open the repository.
2. Select the file to modify.
3. Click the edit icon.
4. Make the changes.
5. Review the modified file.
6. Commit the changes.


### 12.2 Clone the Repository

If Git is installed, the repository can be cloned
to a local computer.

```bash
git clone https://github.com/Grant-Pantaleo/grant-pantaleo.github.io.git
```

Enter the repository directory:

```bash
cd grant-pantaleo.github.io
```

Open the folder in a preferred text editor.


### 12.3 Run a Local Web Server

If Python is installed, a simple local development
server can be started from the repository root.

Windows:

```bash
py -m http.server 8000
```

macOS or Linux:

```bash
python3 -m http.server 8000
```

Open the following address in a browser:

```text
http://localhost:8000/
```

Press Ctrl+C in the terminal to stop the server.

Use only a folder containing files approved for
website development.

Do not place private files inside the served folder.


### 12.4 Commit Local Changes

Review the repository status:

```bash
git status
```

Stage a specific modified file:

```bash
git add README.md
```

Create a descriptive commit:

```bash
git commit -m "Update website documentation"
```

Push the commit:

```bash
git push origin main
```

Review staged files before committing to avoid
accidentally publishing private documents.


<!-- ==========================================================
     SECTION 13: QUALITY ASSURANCE
     ========================================================== -->

## 13. Quality Assurance

The following checklist should be completed during
website integration and deployment testing.

<!--
     Replace [ ] with [x] after each item has been
     successfully tested.

     Code preparation does not constitute successful
     deployment or functionality verification.
-->

### General Website

- [ ] Homepage loads successfully.
- [ ] All eight website pages load.
- [ ] Shared stylesheet loads.
- [ ] Shared JavaScript loads.
- [ ] Browser console has no unexpected errors.
- [ ] Navigation is consistent across every page.
- [ ] All internal page links work.
- [ ] Footer links work.
- [ ] Back-to-top links work.

### Branding

- [ ] GP Machine Shop logo loads.
- [ ] Header logo links to the homepage.
- [ ] Browser favicon appears.
- [ ] Footer logo appears where configured.
- [ ] Website colours are consistent.
- [ ] Light mode works.
- [ ] Dark mode works.
- [ ] Theme selection persists across pages.

### Responsive Design

- [ ] Desktop layout works.
- [ ] Tablet layout works.
- [ ] Mobile layout works.
- [ ] Mobile navigation opens and closes.
- [ ] Tables scroll horizontally where necessary.
- [ ] Text does not overflow its container.
- [ ] Keyboard navigation is functional.

### Calculators

- [ ] Spindle speed calculator.
- [ ] Cutting speed calculator.
- [ ] Milling feed rate calculator.
- [ ] Unit conversion calculator.
- [ ] Gauge block stack calculator.
- [ ] Machine project time estimator.
- [ ] Gear ratio calculator.
- [ ] Ohm's law and electrical power calculator.
- [ ] Battery runtime estimator.
- [ ] Resistor colour code calculator.
- [ ] Fraction conversion calculator.
- [ ] Invalid inputs are handled correctly.
- [ ] Measurement units are displayed correctly.

### Technical Reference Library

- [ ] All 43 reference topics appear.
- [ ] Search functionality works.
- [ ] Category filtering works.
- [ ] Expand All works.
- [ ] Collapse All works.
- [ ] Thermocouple graph loads.
- [ ] Temperature slider works.
- [ ] Individual thermocouple selection works.
- [ ] Printing works.
- [ ] Authorized PDF links work.
- [ ] Technical values have been reviewed.

### Curriculum Vitae

- [ ] Public C.V. information is accurate.
- [ ] Print button works.
- [ ] PDF export works.
- [ ] Website navigation is hidden when printing.
- [ ] Private information is excluded.
- [ ] Printed layout is legible.

### Privacy and Publication

- [ ] No private contact information is published.
- [ ] No unredacted certificates are published.
- [ ] No identity documents are published.
- [ ] No passwords or API keys are committed.
- [ ] Photographs have been reviewed for privacy.
- [ ] PDF redistribution permissions are confirmed.
- [ ] Repository licensing has been reviewed.


<!-- ==========================================================
     SECTION 14: CALCULATOR VALIDATION
     ========================================================== -->

## 14. Calculator Validation

The following known examples can be used to
check calculator functionality.

These are expected mathematical results,
not records of completed automated testing.

| Calculator | Test Input | Expected Result |
|---|---|---|
| Spindle Speed | 100 SFM, 0.5 in diameter | 763.94 RPM |
| Cutting Speed | 1200 RPM, 0.5 in diameter | 157.0796 SFM |
| Milling Feed | 1200 RPM, 4 flutes, 0.002 in/tooth | 9.6 in/min |
| Unit Conversion | 1 inch | 25.4 mm |
| Gauge Blocks | 1.2345 in, default inventory | Exact stack if found within search limit |
| Machine Time | Initial default inputs | Approximately 44 minutes |
| Gear Ratio | 20 driver teeth, 60 driven teeth, 1800 RPM | 3:1, 600 RPM |
| Ohm's Law | 12 V, 6 ohms | 2 A, 24 W |
| Battery Runtime | 48 V, 15 Ah, 250 W, 90% efficiency, 80% usable | 2.0736 hours |
| Resistor Code | Green, blue, yellow, gold | 560 kilohms ±5% |
| Fraction Conversion | 3/8 inch | 0.375 in, 9.525 mm |

Additional testing should include:

- Empty inputs.
- Negative inputs.
- Zero divisors.
- Very large measurements.
- Very small measurements.
- Imperial and metric unit selection.
- Multiple machining operations.
- Unavailable gauge block combinations.
- Mobile browser functionality.


<!-- ==========================================================
     SECTION 15: PRIVACY AND SECURITY
     ========================================================== -->

## 15. Privacy and Security

This repository is intended to be publicly accessible.

Any committed file may be accessible independently
of whether it is linked on the website.

### Information That Must Remain Private

- Private email addresses.
- Personal telephone numbers.
- Residential addresses.
- Postal codes.
- Government identification numbers.
- Driver's licence numbers.
- Private credential identification numbers.
- Personal signatures.
- Passwords.
- API keys.
- Confidential employment documents.
- Confidential technical drawings.
- Private photograph metadata.

### Document Redaction

Sensitive information must be permanently removed
from a document before uploading it.

Covering information using website CSS or removable
PDF annotations does not provide adequate protection.

Deleting a file in a subsequent Git commit does not
necessarily remove its contents from repository history.

### Browser Storage

The website stores the visitor's selected colour
theme using browser local storage.

The engineering calculators are designed to process
their inputs locally without transmitting those
inputs to a dedicated calculation server.

### External Services

External profile links may direct visitors to:

- LinkedIn.
- YouTube.
- Instagram.
- Technical document publishers.

Optional embedded social media content may establish
connections to third-party services.

README badges are provided by Shields.io.

Third-party services are subject to their own
privacy policies.


<!-- ==========================================================
     SECTION 16: TECHNICAL DISCLAIMER
     ========================================================== -->

## 16. Technical Disclaimer

The technical calculators, charts, tables, formulas
and illustrations provided by this website are
intended for educational and preliminary reference
purposes.

They are not a substitute for:

- Qualified engineering advice.
- Professional trade qualifications.
- Manufacturer instructions.
- Approved engineering calculations.
- Equipment operating manuals.
- Applicable laws, codes and standards.
- Workplace safety procedures.

Users must independently verify calculations,
measurements, tolerances, ratings, torque values,
machine settings and technical specifications
before applying them in practice.

Particular care must be exercised when working with
electrical equipment, pressurized systems, rotating
machinery and safety-critical instrumentation.


<!-- ==========================================================
     SECTION 17: LICENSING
     ========================================================== -->

## 17. Licensing and Copyright

### Source Code

Refer to the repository's existing LICENSE file for
the applicable source code licensing terms.

[View LICENSE](LICENSE)

The existing repository uses the MIT License.

### Personal Content

Personal photographs, biographical information,
credential documents and portfolio content should
not be assumed to be available for unrestricted reuse.

The repository owner should clarify the intended
licensing scope before publication.

### GP Machine Shop Branding

The GP Machine Shop name, logo and associated
personal branding are not intended to be granted
as unrestricted branding assets through the
source code license.

### Third-Party Content

Third-party technical documentation, trademarks,
product names and reference materials remain the
property of their respective owners.

The repository's source code license does not grant
permission to redistribute third-party publications.

All third-party documents must be handled in
accordance with their respective licenses and
copyright requirements.


<!-- ==========================================================
     SECTION 18: DEVELOPMENT ROADMAP
     ========================================================== -->

## 18. Development Roadmap

### Version 1.0 — Initial Website

Code prepared:

- [x] Homepage.
- [x] Shared stylesheet.
- [x] Shared JavaScript.
- [x] Projects page.
- [x] Engineering calculators.
- [x] Technical reference library.
- [x] Certifications page.
- [x] Achievements page.
- [x] Printable C.V.
- [x] Social media page.

Installation and verification:

- [ ] Complete asset directory installation.
- [ ] Upload original GP Machine Shop logo.
- [ ] Update repository documentation.
- [ ] Install .gitignore.
- [ ] Complete website integration testing.
- [ ] Review technical reference accuracy.
- [ ] Verify GitHub Pages deployment.

### Version 1.1 — Portfolio Expansion

- [ ] Add professional headshot.
- [ ] Expand personal project descriptions.
- [ ] Add confirmed project specifications.
- [ ] Add project photographs.
- [ ] Add achievement photographs.
- [ ] Add approved credential documentation.
- [ ] Add public downloadable C.V.
- [ ] Complete professional biography.
- [ ] Confirm social media profile URLs.

### Version 1.2 — Technical Resource Improvements

- [ ] Expand thermocouple reference tables.
- [ ] Improve gauge block search performance.
- [ ] Expand machining operation estimates.
- [ ] Verify technical data against primary sources.
- [ ] Expand hydraulic fitting illustrations.
- [ ] Expand industrial instrumentation symbols.
- [ ] Improve table-level search functionality.
- [ ] Expand printable technical reference layouts.
- [ ] Add automated calculator validation tests.

### Future Development

Potential future features include:

- Additional engineering calculators.
- Engineering drawing library.
- CAD model downloads.
- CNC machining project documentation.
- Industrial controls projects.
- Welding and fabrication references.
- Additional technical illustrations.
- Technical demonstration videos.
- Additional accessibility improvements.
- Search engine optimization improvements.

Future features are proposed improvements and
are not necessarily implemented.


<!-- ==========================================================
     SECTION 19: VERSION HISTORY
     ========================================================== -->

## 19. Version History

| Version | Description | Status |
|---|---|---|
| 1.0 | Initial eight-page portfolio and technical resource library | Integration pending |
| 1.1 | Portfolio content and asset expansion | Planned |
| 1.2 | Technical reference improvements | Planned |

Version numbers are maintained manually.

Update this section when substantial website
changes are completed.


<!-- ==========================================================
     SECTION 20: CONTACT INFORMATION
     ========================================================== -->

## 20. Professional Contact

**Grant Pantaleo**

Mississauga, Ontario, Canada

**Professional portfolio:**

https://grant-pantaleo.github.io/cv

**LinkedIn:**

https://www.linkedin.com/in/guilherme-grant-pantaleo/

Additional public contact channels may be added
to the Socials page when available.


<!-- ==========================================================
     SECTION 21: README FOOTER
     ========================================================== -->

---

<div align="center">

    <img src="assets/images/gp-logo.png"
         alt="GP Machine Shop"
         width="65">

    <h3>GP Machine Shop</h3>

    <p>
        Personal Portfolio | Technical Resources |
        Continuous Learning
    </p>

    <p>
        Copyright &copy; 2026 Grant Pantaleo
    </p>

</div>

<!-- ==========================================================
     END OF FILE: README.md
     ========================================================== -->
