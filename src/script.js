// ===============================================
// UNIFIED FORM VALIDATION SCRIPT (DRY APPROACH)
// Works for both Signup and Login pages
// ===============================================

// Common Elements (present on both pages)
const passwordInput = document.getElementById('password');
const emailInput = document.getElementById('email');
const passwordEyeContainer = document.getElementById('passwordEyeContainer');
const passwordEye = document.getElementById('passwordEye');

// Signup-specific elements (only exist on signup page)
const confirmPasswordInput = document.getElementById('confirmPassword');
const firstNameInput = document.getElementById('firstName');
const lastNameInput = document.getElementById('lastName');
const checkboxInput = document.getElementById('check');
const confirmPasswordEyeContainer = document.getElementById('confirmPasswordEyeContainer');
const confirmPasswordEye = document.getElementById('confirmPasswordEye');

// ===============================================
// UTILITY FUNCTIONS
// ===============================================

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidName(name) {
    const nameRegex = /^[a-zA-Z\s'-]+$/;
    return nameRegex.test(name) && name.trim().length > 0;
}

function isStrongPassword(password) {
    const strongPasswordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    return strongPasswordRegex.test(password);
}

function showAlert(errors) {
    alert("Please fix the following issues:\n\n• " + errors.join("\n• "));
}

function setBorderColor(element, isError) {
    if (element) {
        element.style.borderColor = isError ? '#ef4444' : '#969595';
    }
}

// ===============================================
// PASSWORD VISIBILITY FUNCTIONS
// ===============================================

function togglePasswordVisibility(inputElement, eyeElement) {
    if (inputElement.type === 'password') {
        inputElement.type = 'text';
        eyeElement.classList.remove('fa-eye');
        eyeElement.classList.add('fa-eye-slash');
    } else {
        inputElement.type = 'password';
        eyeElement.classList.remove('fa-eye-slash');
        eyeElement.classList.add('fa-eye');
    }
}

function checkPasswordRequirements(inputElement, eyeContainer, eyeElement) {
    const passwordLength = inputElement.value.length;

    if (passwordLength >= 3) {
        eyeContainer.classList.remove('hidden');
    } else {
        eyeContainer.classList.add('hidden');
        inputElement.type = 'password';
        eyeElement.classList.remove('fa-eye-slash');
        eyeElement.classList.add('fa-eye');
    }
}

// ===============================================
// VALIDATION FUNCTIONS
// ===============================================

function validateCommonFields() {
    const errors = [];
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    // Email validation
    if (!email) {
        errors.push("Email Address is required");
    } else if (!isValidEmail(email)) {
        errors.push("Please enter a valid email address (e.g., user@example.com)");
    }

    // Password validation
    if (!password) {
        errors.push("Password is required");
    } else if (password.length < 6) {
        errors.push("Password must be at least 6 characters long");
    }

    return errors;
}

function validateSignupFields() {
    const errors = validateCommonFields();
    
    // Additional signup validations
    const firstName = firstNameInput?.value.trim();
    const lastName = lastNameInput?.value.trim();
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput?.value;
    const isTermsAccepted = checkboxInput?.checked;

    // Name validations
    if (!firstName) {
        errors.push("First Name is required");
    } else if (!isValidName(firstName)) {
        errors.push("First Name should contain only letters, spaces, hyphens, and apostrophes");
    }

    if (!lastName) {
        errors.push("Last Name is required");
    } else if (!isValidName(lastName)) {
        errors.push("Last Name should contain only letters, spaces, hyphens, and apostrophes");
    }

    // Enhanced password validation for signup
    if (password && password.length >= 6) {
        if (password.length < 8) {
            errors.push("Password must be at least 8 characters long");
        }
        if (!isStrongPassword(password)) {
            errors.push("Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character (@$!%*?&)");
        }
    }

    // Confirm password validation
    if (!confirmPassword) {
        errors.push("Confirm Password is required");
    } else if (password !== confirmPassword) {
        errors.push("Passwords do not match");
    }

    // Terms validation
    if (!isTermsAccepted) {
        errors.push("You must accept the Terms & Conditions to continue");
    }

    return errors;
}

// ===============================================
// FORM SUBMISSION FUNCTIONS
// ===============================================

function submitForm() {
    const errors = validateSignupFields();

    if (errors.length > 0) {
        showAlert(errors);
        return false;
    }

    alert("Form submitted successfully! Welcome to Credio Bank!");
    console.log("Signup successful");
    return true;
}

function loginUser() {
    const errors = validateCommonFields();

    if (errors.length > 0) {
        showAlert(errors);
        return false;
    }

    alert("Login successful! Welcome back to Credio Bank!");
    console.log("Login successful");
    return true;
}

// ===============================================
// REAL-TIME VALIDATION SETUP
// ===============================================

function setupRealTimeValidation() {
    // Email validation
    if (emailInput) {
        emailInput.addEventListener('blur', function() {
            const isError = this.value.trim() && !isValidEmail(this.value.trim());
            setBorderColor(this, isError);
        });
    }

    // Password validation
    if (passwordInput) {
        passwordInput.addEventListener('blur', function() {
            const minLength = firstNameInput ? 8 : 6; // 8 for signup, 6 for login
            const isError = this.value && this.value.length < minLength;
            setBorderColor(this, isError);
        });
    }

    // Signup-specific validations
    if (firstNameInput) {
        firstNameInput.addEventListener('blur', function() {
            const isError = this.value.trim() && !isValidName(this.value.trim());
            setBorderColor(this, isError);
        });
    }

    if (lastNameInput) {
        lastNameInput.addEventListener('blur', function() {
            const isError = this.value.trim() && !isValidName(this.value.trim());
            setBorderColor(this, isError);
        });
    }

    if (confirmPasswordInput) {
        confirmPasswordInput.addEventListener('blur', function() {
            const isError = this.value && passwordInput.value && this.value !== passwordInput.value;
            setBorderColor(this, isError);
        });
    }
}

// ===============================================
// PASSWORD EYE ICON SETUP
// ===============================================

function setupPasswordEyeIcons() {
    // Main password field
    if (passwordInput && passwordEyeContainer && passwordEye) {
        // Toggle visibility on click
        passwordEyeContainer.addEventListener('click', () => {
            togglePasswordVisibility(passwordInput, passwordEye);
        });

        // Show/hide eye icon based on input length
        passwordInput.addEventListener('input', () => {
            checkPasswordRequirements(passwordInput, passwordEyeContainer, passwordEye);
            
            // Signup-specific: Enable/disable confirm password
            if (confirmPasswordInput) {
                if (passwordInput.value.length >= 6) {
                    confirmPasswordInput.disabled = false;
                } else {
                    confirmPasswordInput.disabled = true;
                    confirmPasswordInput.value = '';
                    if (confirmPasswordEyeContainer) {
                        confirmPasswordEyeContainer.classList.add('hidden');
                        confirmPasswordInput.type = 'password';
                        confirmPasswordEye.classList.remove('fa-eye-slash');
                        confirmPasswordEye.classList.add('fa-eye');
                    }
                }
            }
        });
    }

    // Confirm password field (signup only)
    if (confirmPasswordInput && confirmPasswordEyeContainer && confirmPasswordEye) {
        // Toggle visibility on click
        confirmPasswordEyeContainer.addEventListener('click', () => {
            togglePasswordVisibility(confirmPasswordInput, confirmPasswordEye);
        });

        // Show/hide eye icon based on input length
        confirmPasswordInput.addEventListener('input', () => {
            const confirmPasswordLength = confirmPasswordInput.value.length;
            
            if (confirmPasswordLength >= 3 && !confirmPasswordInput.disabled) {
                confirmPasswordEyeContainer.classList.remove('hidden');
            } else {
                confirmPasswordEyeContainer.classList.add('hidden');
                confirmPasswordInput.type = 'password';
                confirmPasswordEye.classList.remove('fa-eye-slash');
                confirmPasswordEye.classList.add('fa-eye');
            }
        });
    }
}

// ===============================================
// INITIALIZATION
// ===============================================

function initializeFormValidation() {
    setupPasswordEyeIcons();
    setupRealTimeValidation();
    
    // Initial eye icon check
    if (passwordInput && passwordEyeContainer && passwordEye) {
        checkPasswordRequirements(passwordInput, passwordEyeContainer, passwordEye);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeFormValidation);
} else {
    initializeFormValidation();
}

// ===============================================
// GLOBAL FUNCTIONS (for onclick attributes)
// ===============================================
window.submitForm = submitForm;
window.loginUser = loginUser;