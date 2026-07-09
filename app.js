document.addEventListener('DOMContentLoaded', () => {
    // 1. Splash Screen Logic (Only on index.html)
    const splash = document.getElementById('splash');
    if (splash) {
        setTimeout(() => {
            splash.classList.add('fade-out');
            setTimeout(() => splash.remove(), 500);
        }, 1500); // Aesthetic & Minimalist Design: Quick, branded entry
    }

    // 2. Button Micro-interactions (Feedback - System Status)
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('touchstart', () => btn.style.transform = 'scale(0.97)');
        btn.addEventListener('touchend', () => btn.style.transform = 'scale(1)');
    });

    // 3. Simple Form Validation (Error Prevention)
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
        searchBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const dest = document.getElementById('destination').value;
            if(!dest) {
                alert('Please enter a destination to continue.'); // Heuristic: Error Prevention
            } else {
                window.location.href = 'results.html';
            }
        });
    }

    // 4. Payment processing simulation
    const payBtn = document.getElementById('payBtn');
    if (payBtn) {
        payBtn.addEventListener('click', (e) => {
            e.preventDefault();
            payBtn.innerHTML = '<span class="material-symbols-rounded loading-spinner">autorenew</span> Processing...';
            setTimeout(() => {
                alert('Booking Confirmed! Check your email for details.'); // Heuristic: Visibility of System Status
                window.location.href = 'index.html';
            }, 2000);
        });
    }
});
