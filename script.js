// Main Script File for LuxeStore

document.addEventListener('DOMContentLoaded', () => {
    // 1. Header Scroll Effect
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Remove active class from all links
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });

                // Add active class to clicked link
                this.classList.add('active');

                // Scroll to element
                window.scrollTo({
                    top: targetElement.offsetTop - 70,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 3. Product Filter Buttons
    const filterBtns = document.querySelectorAll('.filter-btn');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            // Note: In a real app, this would filter the products grid based on category.
            // For this UI demo, we can just add a subtle animation to the grid.
            const grid = document.querySelector('.product-grid');
            grid.style.opacity = '0';
            setTimeout(() => {
                grid.style.opacity = '1';
                grid.style.transition = 'opacity 0.4s ease';
            }, 300);
        });
    });

    // 4. Add to Cart Animation
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const cartBadge = document.querySelector('.cart-badge');

    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();

            // Button animation
            const icon = this.querySelector('i');
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-check');
            this.style.backgroundColor = 'var(--primary)';

            // Update cart badge
            let currentCount = parseInt(cartBadge.innerText);
            cartBadge.innerText = currentCount + 1;

            // Badge animation
            cartBadge.style.transform = 'scale(1.5)';
            setTimeout(() => {
                cartBadge.style.transform = 'scale(1)';
            }, 300);

            // Reset button
            setTimeout(() => {
                icon.classList.remove('fa-check');
                icon.classList.add('fa-plus');
                this.style.backgroundColor = '';
            }, 2000);
        });
    });
});
