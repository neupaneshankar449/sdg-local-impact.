# How Waling Water Watch Works

## 1. Project Overview

Waling Water Watch is a one-page website that presents water supply information for Ward 14 of Waling Municipality.

The website uses HTML5, CSS3, JavaScript (ES6+) and JSON. It does not use any external JavaScript framework or library.

## 2. HTML Structure

The `index.html` file provides the structure of the website.

It contains:

- Header: Displays the project title.
- Navigation: Provides links to different sections.
- Main: Contains the main website content.
- About section: Explains the project.
- Water information section: Displays water supply records.
- Report section: Contains the form for submitting updates.
- Footer: Displays project information.

Semantic HTML elements help organize the content.

## 3. CSS Styling

The `style.css` file controls the appearance of the website.

It is responsible for:

- Colours and typography.
- Spacing and alignment.
- Water information cards.
- Form styling.
- Responsive layout.
- Mobile and desktop views.

CSS Grid and Flexbox are used to arrange website elements.

## 4. JSON Data

The `data.json` file stores water supply records in JSON format.

Each record contains information such as:

- ID
- Area name
- Water supply source
- Supply days per week
- Supply time
- Duration in hours
- Availability
- Water quality concern status
- Last checked date

JavaScript retrieves the JSON data using the Fetch API.

## 5. JavaScript Functionality

The `script.js` file controls the interactive features.

### Loading Records

The `fetch()` method requests data from `data.json`.

The response is converted into JavaScript objects using `response.json()`.

### Displaying Records

JavaScript uses array methods and template literals to generate HTML cards dynamically.

### Searching

Users can search for an area or water source. The search is case-insensitive.

### Filtering

Users can filter records according to water availability.

### Sorting

Records can be sorted by supply duration:

- Shortest duration first.
- Longest duration first.

### Summary

The `reduce()` method calculates summary information from the displayed records.

### Favourites

Users can mark records as favourites. Favourite IDs are saved in browser Local Storage.

### Report Form

Users can submit new water supply information through a form.

JavaScript validates the input and saves submitted records in Local Storage.

## 6. Local Storage

Local Storage allows the browser to remember information between page reloads.

This project uses it for:

- Favourite records.
- Newly submitted water supply records.

The original JSON file is not modified when a user submits a record. New records are stored in Local Storage.

## 7. Event Handling

JavaScript event listeners respond to user actions.

Examples include:

- Typing in the search field.
- Changing the availability filter.
- Changing the sorting option.
- Clicking the favourite button.
- Submitting the report form.

Event delegation is used for handling favourite button clicks on dynamically generated records.

## 8. Responsive Design

The website uses a mobile-first design approach.

CSS media queries adjust the layout for different screen sizes.

The website is intended to work on mobile phones, tablets and desktop computers.

## 9. Website Workflow

1. The browser loads `index.html`.
2. CSS styles the page.
3. JavaScript starts executing.
4. JavaScript fetches records from `data.json`.
5. Records are displayed as cards.
6. Users interact with search, filters, sorting and favourites.
7. New submitted records are stored in Local Storage.

## 10. Limitations

- Information depends on the accuracy of collected records.
- Water supply schedules may change.
- Local Storage data belongs to the current browser and device.
- Submitted records are not automatically uploaded to a central database.
- The website does not perform laboratory water quality testing.

## Conclusion

Waling Water Watch demonstrates how HTML, CSS, JavaScript, JSON and browser Local Storage can be combined to create an interactive and responsive information website.