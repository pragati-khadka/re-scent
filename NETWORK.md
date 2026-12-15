
# RE:SCENT – Network and Deployment Documentation

## 1. Project Access

RE:SCENT is a web-based project designed to run in a web browser.

During development, the website is accessed locally using Visual Studio Code and the Live Server extension.

## 2. Local Development

- Development environment: Visual Studio Code
- Local server: Live Server extension
- Main page: index.html
- Data file: data.json
- Styling: style.css
- Functionality: script.js

## 3. Data Loading

The website retrieves survey records from `data.json` using the JavaScript Fetch API.

The JSON file is loaded through a local development server or web hosting server.

## 4. Browser Storage

The website uses browser localStorage to save:
- Favourite survey records.
- Additional records submitted through the website form.

This information is stored in the user's browser and is not automatically shared with other visitors.

## 5. Deployment Plan

The project will be deployed using GitHub Pages.

GitHub Pages provides HTTPS hosting, allowing the website to be accessed through a public web link.

## 6. Network Requirements

- An internet connection is required to access the deployed website.
- A modern web browser is required.
- The website uses HTML, CSS, JavaScript, and JSON files.
- JavaScript Fetch requires the website to run through a server rather than opening the HTML file directly using the file system.

## 7. Security and Privacy

The original survey records are anonymized. The project does not include respondents' names, email addresses, or phone numbers.

Additional form submissions are stored locally in the browser using localStorage.
