/**
 * Custom Navigation Logic
 * Creates a SPA-like experience with smooth transitions
 */

function scrollUp() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function navigate(viewId) {
    // Hide all views
    const views = document.querySelectorAll('.view');
    views.forEach(v => {
        v.classList.remove('view-active');
        v.classList.add('view-hidden');
    });

    // Show selected view
    const target = document.getElementById(`view-${viewId}`);
    if (target) {
        target.classList.remove('view-hidden');
        target.classList.add('view-active');
    }

    // Scroll back to top if not home
    if (viewId !== 'home') {
        scrollUp();
    }
}

// Ensure the page starts on home
document.addEventListener('DOMContentLoaded', () => {
    navigate('home');

    // Smooth scrolling for anchor links within the home page
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const elm = document.querySelector(this.getAttribute('href'));
            if (elm) {
                elm.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
