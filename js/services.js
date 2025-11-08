document.addEventListener('DOMContentLoaded', function() {
    // Add click event listeners to all service links
    const serviceLinks = document.querySelectorAll('.service-link');
    
    serviceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Prevent immediate navigation
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'translateY(-2px)';
            }, 150);

            // Get the service type from the href
            const href = this.getAttribute('href');
            
            // Navigate to appointment page after a short delay
            setTimeout(() => {
                window.location.href = href;
            }, 300);
        });

        // Add hover animation
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });

        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
});