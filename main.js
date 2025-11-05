// js/main.js

// 1. Find the button in our HTML and save it in a variable
const hamburgerButton = document.getElementById('hamburger-button');

// 2. Find the navigation menu in our HTML and save it
const mainNav = document.getElementById('main-nav');

// 3. Add an "event listener" to the button.
// This tells the browser: "Hey, listen for a 'click' on this button."
hamburgerButton.addEventListener('click', () => {
    // When the button is clicked, do this:
    
    // Toggle a CSS class on the button (for the "X" animation)
    hamburgerButton.classList.toggle('is-active');

    // Toggle a CSS class on the menu (to make it show/hide)
    mainNav.classList.toggle('is-active');
});