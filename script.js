document.addEventListener('DOMContentLoaded', () => {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.classList.toggle('toggle');

            // Animate hamburger bars (optional simple animation)
            // const bars = hamburger.querySelectorAll('.bar');
            // ... add specific standard animation classes if needed
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            if (hamburger) hamburger.classList.remove('toggle');
        });
    });

    // Helper to format currency if needed
    window.formatPrice = (price) => {
        return 'Rs. ' + price.toLocaleString();
    };

    // Product Page Logic: Size Selection & WhatsApp Link Update
    const sizeButtons = document.querySelectorAll('.size-selector button');
    const whatsappBtn = document.querySelector('.product-actions .btn-whatsapp');

    if (sizeButtons.length > 0 && whatsappBtn) {
        let currentSize = 'M'; // Default
        const productName = document.querySelector('.product-title').innerText;

        const updateLink = () => {
            const text = encodeURIComponent(`I'm interested in ${productName} (Size: ${currentSize})`);
            whatsappBtn.href = `https://wa.me/923062583202?text=${text}`;
        };

        sizeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all
                sizeButtons.forEach(b => b.classList.remove('active'));
                // Add to clicked
                btn.classList.add('active');
                // Update size
                currentSize = btn.innerText;
                updateLink();
            });
        });
    }
});
