document.addEventListener("DOMContentLoaded", () => {
    
    // ===================================
    // ==== MOBILE NAVIGATION ====
    // ===================================
    const hamburger = document.getElementById('hamburger-button');
    const nav = document.getElementById('main-nav');
    const overlay = document.getElementById('menu-overlay');

    function toggleMenu() {
        hamburger.classList.toggle('is-active');
        nav.classList.toggle('is-active');
        overlay.classList.toggle('is-active');
        document.body.classList.toggle('no-scroll');
    }

    // Only add these listeners if the elements exist on this page
    if (hamburger && nav && overlay) {
        hamburger.addEventListener('click', toggleMenu);
        overlay.addEventListener('click', toggleMenu);
        
        const navLinks = document.querySelectorAll('#main-nav a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (nav.classList.contains('is-active')) toggleMenu();
            });
        });
    }

    // ===================================
    // ==== WEDDING COUNTDOWN TIMER ====
    // ===================================
    if (document.getElementById("countdown")) {
        const weddingDate = new Date("December 5, 2024 15:00:00").getTime();
        const countdownInterval = setInterval(function() {
            const now = new Date().getTime();
            const distance = weddingDate - now;

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            if (document.getElementById("days")) {
                document.getElementById("days").innerHTML = days < 10 ? '0' + days : days;
                document.getElementById("hours").innerHTML = hours < 10 ? '0' + hours : hours;
                document.getElementById("minutes").innerHTML = minutes < 10 ? '0' + minutes : minutes;
                document.getElementById("seconds").innerHTML = seconds < 10 ? '0' + seconds : seconds;
            }

            if (distance < 0) {
                clearInterval(countdownInterval);
                if (document.getElementById("countdown")) {
                   document.getElementById("countdown").innerHTML = "<h2>We're Married!</h2>";
                }
            }
        }, 1000);
    }

    // ===================================
    // ==== RSVP POPUP (THE FIX) ====
    // ===================================
    const rsvpBtn = document.getElementById('rsvp-button');
    const rsvpModal = document.getElementById('rsvp-modal');
    const closeButton = document.querySelector('.close-button');

    // 1. Check if we are on the RSVP page by seeing if the button exists
    if (rsvpBtn && rsvpModal) {
        
        // 2. Add click event to the button
        rsvpBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Stops any default button behavior
            rsvpModal.classList.add('is-active'); // Shows the modal
        });

        // 3. Close when 'X' is clicked
        if (closeButton) {
            closeButton.addEventListener('click', function() {
                rsvpModal.classList.remove('is-active');
            });
        }

        // 4. Close when clicking outside the white box
        window.addEventListener('click', function(e) {
            if (e.target === rsvpModal) {
                rsvpModal.classList.remove('is-active');
            }
        });
    }
});