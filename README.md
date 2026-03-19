# Dynamic-Alert-Buttons

This project extends the AlertButton component from previous assignments and introduces dynamic rendering using the JavaScript .map() function. The goal is to build a flexible Toolbar that generates multiple buttons from a data array, including both normal cases and edge cases.
The project was built using Vite + React, following the assignment requirements.

        - Render multiple components dynamically using .map()
        - Pass object properties as props to child components
        - Understand and correctly use the key prop
        - Demonstrate component behavior through normal and edge test cases

## Setup Instructions
1. Create the Vite project
npm create vite@latest dynamic-toolbar-assignment -- --template react


2. Navigate into the project
    cd dynamic-toolbar-assignment


3. Install dependencies
    npm install


4. Start the development server
    npm run dev


Note: Vite requires .jsx extensions for files containing JSX.


## Components
AlertButton.jsx
A reusable button component that displays an alert when clicked.
Toolbar.jsx
Renders a list of AlertButton components dynamically using .map().
Includes normal test cases and edge cases inside a single array.

## Test Cases

### Normal Test Cases
1. Download Button
- Input: { message: "Downloading!", children: "Download File" }
- Behavior: Renders a button labeled “Download File.”
- Expected Result: Clicking the button shows an alert that says “Downloading!”

2. Share Button
- Input: { message: "Sharing!", children: "Share Document" }
- Behavior: Renders a button labeled “Share Document.”
- Expected Result: Clicking the button shows an alert that says “Sharing!”

3. Upload Button
- Input: { message: "Uploading!", children: "Upload Image" }
- Behavior: Renders a button labeled “Upload Image.”
- Expected Result: Clicking the button shows an alert that says “Uploading!”

###  Edge Test Cases
4. Missing Children (Empty Label)
- Input: { message: "No label", children: "" }
- Behavior: Renders a button with no visible text.
- Expected Result: Clicking the button still shows an alert that says “No label.”

5. Empty Message
- Input: { message: "", children: "No Message" }
- Behavior: Renders a button labeled “No Message.”
- Expected Result: Clicking the button shows an empty alert popup.

6. Non‑String Message
- Input: { message: 123345! @#$%^&*(), children: "Special Chars and numbers" }
- Behavior: Renders a button labeled “Number Message.”
- Expected Result: Clicking the button shows an alert with the number 12345.




React loops through this array using .map() and renders an AlertButton for each object.
Each button receives:
- message -> used inside the alert
- children -> used as the button label






