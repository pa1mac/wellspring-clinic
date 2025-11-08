document.addEventListener('DOMContentLoaded', function() {
    // Get the service from URL parameters
    const urlParams = new URLSearchParams(window.location.search);
    const serviceParam = urlParams.get('service');

    // If a service was selected, set it in the dropdown
    if (serviceParam) {
        const serviceSelect = document.getElementById('service');
        if (serviceSelect) {
            serviceSelect.value = serviceParam;
        }
    }

    const appointmentForm = document.getElementById('appointmentForm');

    if (appointmentForm) {
        appointmentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Basic form validation
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const service = document.getElementById('service').value;
            const date = document.getElementById('date').value;

            if (!name || !email || !phone || !service || !date) {
                alert('Please fill in all required fields');
                return;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                alert('Please enter a valid email address');
                return;
            }

            // Phone validation (basic)
            const phonePattern = /^\d{10}$/;
            if (!phonePattern.test(phone.replace(/\D/g, ''))) {
                alert('Please enter a valid 10-digit phone number');
                return;
            }

            // Date validation
            const selectedDate = new Date(date);
            const today = new Date();
            if (selectedDate < today) {
                alert('Please select a future date');
                return;
            }

            // If all validations pass, show success message
            const messageDiv = document.getElementById('formMessage');
            messageDiv.textContent = 'Appointment request submitted successfully! We will contact you soon to confirm.';
            messageDiv.className = 'form-message success';
            appointmentForm.reset();
            
            // Clear the success message after 5 seconds
            setTimeout(() => {
                messageDiv.style.opacity = '0';
                setTimeout(() => {
                    messageDiv.textContent = '';
                    messageDiv.className = 'form-message';
                }, 300);
            }, 5000);
        });
    }
});