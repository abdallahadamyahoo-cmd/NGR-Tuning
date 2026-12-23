document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Menu Toggle
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });

    // 2. Booking Modal Logic
    const modal = document.getElementById('bookingModal');
    const openButtons = document.querySelectorAll('.open-modal-btn');
    const closeModal = document.getElementById('closeModal');
    const bookingForm = document.getElementById('bookingForm');
    const formMessage = document.getElementById('formMessage');

    openButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            modal.style.display = 'flex';
            formMessage.textContent = '';
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 3. Handle Form Submission
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            formMessage.textContent = 'Booking request received! Kebda Auto will call you shortly to confirm.';
            bookingForm.reset();

            setTimeout(() => {
                modal.style.display = 'none';
                formMessage.textContent = '';
            }, 2500);
        });
    }
});
