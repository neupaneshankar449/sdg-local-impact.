# AI Usage Log – Waling Water Watch

## 1. Introduction

I used ChatGPT as a learning and development assistant while creating the Waling Water Watch website for SDG 6: Clean Water and Sanitation.

AI was used to understand concepts, plan the website structure, troubleshoot errors, and improve documentation. I reviewed and tested the suggested code before using it.

## 2. Important Prompts and Their Uses

### Prompt 1: Website planning
**Prompt:** Help me plan a website about local water supply information in Ward 14, Waling Municipality.

**Use:** Helped me organize the project idea, identify website sections, and plan the main features.

### Prompt 2: HTML development
**Prompt:** Help me create the HTML structure for my water supply information website.

**Use:** Helped me understand semantic HTML elements and organize the website sections.

### Prompt 3: JavaScript functionality
**Prompt:** Help me implement search, category filtering, sorting, favourites, and a report form using JavaScript.

**Use:** Helped me understand DOM manipulation, event handling, arrays, and localStorage.

### Prompt 4: GitHub Pages deployment
**Prompt:** Guide me step by step to deploy my website using GitHub Pages.

**Use:** Helped me publish the website and understand GitHub Pages settings.

### Prompt 5: Network analysis
**Prompt:** Guide me through preparing NETWORK.md using Chrome Developer Tools.

**Use:** Helped me inspect HTTP requests, response headers, caching, and DNS lookup.

## 3. Incorrect or Unhelpful AI Response

During development, an earlier JavaScript version attempted to access an HTML element that was missing from the page.

This caused a browser console error:

`Cannot read properties of null (reading 'addEventListener')`

I discovered the problem by checking the browser console and comparing the JavaScript element IDs with the HTML IDs. The code was then corrected and tested again.

## 4. My Own Contribution
One change I made during development was correcting the connection between HTML elements and JavaScript.

Initially, JavaScript could not find an HTML element because its ID did not match the ID used in the JavaScript code. This caused an error when adding an event listener.

I checked the HTML and JavaScript files, corrected the mismatched element ID, and tested the website again.

This helped me understand how JavaScript accesses HTML elements using the DOM.
## 5. Learning and Reflection

Using AI helped me understand website development concepts and solve programming problems. However, I learned that AI-generated code must be checked and tested because it may not always match the existing project.

I used AI as a supporting tool while reviewing and testing the project myself.