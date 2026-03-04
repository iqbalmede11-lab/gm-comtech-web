// contact form validation with email simulation
const form = document.getElementById('quickForm');
if (form) {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let valid = true;
        
        // clear all errors
        document.querySelectorAll('.error-msg').forEach(el => {
            el.style.display = 'none';
        });
        
        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const msg = document.getElementById('message');
        
        // validate name
        if (!name.value.trim()) {
            showError('nameError', 'Enter your name');
            valid = false;
        }
        
        // validate email
        const emailRegex = /^\S+@\S+\.\S+$/;
        if (!email.value.trim() || !emailRegex.test(email.value)) {
            showError('emailError', 'Valid email required');
            valid = false;
        }
        
        // validate message
        if (!msg.value.trim() || msg.value.length < 5) {
            showError('messageError', 'Message too short (min 5 characters)');
            valid = false;
        }
        
        // optional phone validation
        const phoneDigits = phone.value.replace(/\D/g, '');
        if (phone.value.trim() && (phoneDigits.length < 9 || phoneDigits.length > 13)) {
            showError('phoneError', 'Phone must be 9-13 digits');
            valid = false;
        }
        
        if (valid) {
            // Show loading state
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            submitBtn.disabled = true;
            
            // Simulate sending email (for testing)
            setTimeout(() => {
                const statusDiv = document.getElementById('formStatus');
                statusDiv.style.display = 'block';
                statusDiv.textContent = '✓ Transmission sent! GM Comtech will reply shortly.';
                statusDiv.style.color = '#7bb0ff';
                
                // Log the data that would be sent
                console.log('Email would be sent to: gm.comtech@hotmail.com');
                console.log('Name:', name.value);
                console.log('Email:', email.value);
                console.log('Phone:', phone.value);
                console.log('Message:', msg.value);
                
                form.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                setTimeout(() => {
                    statusDiv.style.display = 'none';
                }, 4000);
            }, 1500);
        }
    });
}