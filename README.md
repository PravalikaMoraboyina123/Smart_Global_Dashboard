# Smart Global Dashboard

## Overview

Smart Global Dashboard is a modern web-based application that provides real-time country information, weather data, and geographical details through API integration. The dashboard allows users to search for any country and instantly view important information in a clean, responsive, and professional interface.

This project demonstrates frontend web development concepts including API integration, asynchronous JavaScript, DOM manipulation, responsive design, and modern user interface development.

---

## Objectives

The primary objectives of this project are:

- Fetch real-time data from external APIs.
- Display country-related information dynamically.
- Provide weather information for searched locations.
- Create a professional dashboard-style user interface.
- Demonstrate the use of JavaScript Fetch API.
- Practice API integration and JSON data handling.
- Build a portfolio-ready frontend project.

---

## Features

### Country Information

The dashboard retrieves and displays:

- Country Name
- Capital City
- Population
- National Flag

### Weather Information

The dashboard displays:

- Current Temperature
- Wind Speed
- Real-Time Weather Data

### Country Details

Additional country details include:

- Region
- Languages
- Currency
- Timezone

### User Interface Features

- Dark Theme Design
- Glassmorphism Effects
- Responsive Layout
- Search Functionality
- Hover Effects
- Modern Dashboard Appearance

---

## Technologies Used

### Frontend Technologies

- HTML5
- CSS3
- JavaScript (ES6)

### APIs Used

#### REST Countries API

Used for:

- Country Name
- Capital
- Population
- Flag
- Region
- Languages
- Currency
- Timezone

Official Documentation:

https://restcountries.com

#### Open-Meteo Weather API

Used for:

- Current Temperature
- Wind Speed
- Weather Conditions

Official Documentation:

https://open-meteo.com

---

## Software Requirements

### Development Environment

- Visual Studio Code
- Google Chrome
- Live Server Extension

### Operating System

- Windows
- Linux (Debian/Ubuntu)
- macOS

---

## Project Structure

```text
Smart_Global_Dashboard
│
├── index.html
├── styles.css
├── script.js
├── package.json
├── package-lock.json
├── node_modules
└── README.md
```

---

## Working Procedure

### Step 1

The user enters a country name in the search box.

### Step 2

The application sends a request to the REST Countries API.

### Step 3

Country details are extracted from the API response.

### Step 4

The application fetches weather information.

### Step 5

Country and weather details are displayed on the dashboard.

### Step 6

The user can search for another country and view updated results.

---

## Installation Guide

### Clone Repository

```bash
git clone https://github.com/PravalikaMoraboyina123/Smart_Global_Dashboard.git
```

### Navigate to Project Directory

```bash
cd Smart_Global_Dashboard
```

### Open Project

```bash
code .
```

### Run Using Live Server

Right-click on `index.html`

Select:

```text
Open with Live Server
```

The application will open in your browser automatically.

---

## API Integration

### REST Countries API Example

```javascript
fetch("https://restcountries.com/v3.1/name/india")
```

### Weather API Example

```javascript
fetch("https://api.open-meteo.com/v1/forecast")
```

### JSON Processing Example

```javascript
fetch(url)
.then(response => response.json())
.then(data => {
    console.log(data);
});
```

---

## Learning Outcomes

After completing this project, the following concepts were practiced:

- HTML Structure Design
- CSS Styling
- Responsive Web Design
- JavaScript Functions
- Fetch API
- Promises
- JSON Data Handling
- API Integration
- DOM Manipulation
- Dashboard Development
- Error Handling
- Frontend Project Deployment

---

## Future Enhancements

The following improvements can be implemented in future versions:

### News Integration

- Real-time global news
- Country-specific news

### Currency Exchange Rates

- Live exchange rates
- Currency conversion

### Interactive Charts

- Population charts
- Weather graphs
- Country comparison charts

### Maps Integration

- Country location visualization
- Interactive world maps

### Additional Features

- Search History
- Dark/Light Theme Toggle
- Export Reports
- Multi-language Support
- Progressive Web App (PWA)

---

## Deployment

The project can be deployed using:

### GitHub Pages

Settings → Pages → Deploy from Branch → main → /(root)

### Other Platforms

- Netlify
- Vercel
- GitHub Pages
- Render

---

## Testing

The application has been tested for:

- Country Search Functionality
- API Connectivity
- Data Rendering
- Responsive Layout
- Browser Compatibility

Supported Browsers:

- Google Chrome
- Microsoft Edge
- Mozilla Firefox
- Brave Browser

---

## Repository

GitHub Repository:

https://github.com/PravalikaMoraboyina123/Smart_Global_Dashboard

---

## Author

**Pravalika Moraboyina**

Computer Science / Data Science Student

Interested Areas:

- Web Development
- Data Science
- Machine Learning
- Cyber Security
- Dashboard Development
- API Integration

---
Website Link : 

https://pravalikamoraboyina123.github.io/Smart_Global_Dashboard/

---

## Acknowledgements

This project utilizes publicly available APIs and resources:

- REST Countries API
- Open-Meteo API
- Visual Studio Code
- GitHub Pages
