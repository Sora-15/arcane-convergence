const registrationForm = document.getElementById('registrationForm');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

registrationForm.addEventListener('submit', (event) => {
    // Prevent form submission for now
    event.preventDefault();

    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (password !== confirmPassword) {
        alert('Passwords do not match. Please try again.');
    } else {
        // Submit the form if the passwords match
        registrationForm.submit();
    }
});