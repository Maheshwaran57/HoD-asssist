/* ==========================================================================
   HOD ASSIST - PORTAL LOGIN CONTROLLER (login.js)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // Fade out loader
  const loader = document.getElementById('loaderWrapper');
  if (loader) {
    setTimeout(() => loader.classList.add('fade-out'), 300);
  }

  // Password hide/show eyeball toggle
  const togglePassBtn = document.getElementById('togglePassAdmin');
  const passwordInput = document.getElementById('adminPassword');
  
  if (togglePassBtn && passwordInput) {
    togglePassBtn.addEventListener('click', () => {
      if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        togglePassBtn.className = 'fa-solid fa-eye-slash toggle-password-eye-icon';
      } else {
        passwordInput.type = 'password';
        togglePassBtn.className = 'fa-solid fa-eye toggle-password-eye-icon';
      }
    });
  }

  // Checkbox show password link helper
  const showCheckbox = document.getElementById('showStudentPassToggle');
  if (showCheckbox && passwordInput) {
    showCheckbox.addEventListener('change', () => {
      passwordInput.type = showCheckbox.checked ? 'text' : 'password';
      if (togglePassBtn) {
        togglePassBtn.className = showCheckbox.checked ? 'fa-solid fa-eye-slash toggle-password-eye-icon' : 'fa-solid fa-eye toggle-password-eye-icon';
      }
    });
  }

  // Form Submit Handler
  const loginForm = document.getElementById('adminLoginForm');

  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      clearFormErrors(loginForm);

      const usernameInput = document.getElementById('adminUsername');
      
      let isValid = true;

      // Validate Username
      if (!usernameInput.value.trim()) {
        showError(usernameInput, 'Username is required.');
        isValid = false;
      } else if (!validateUsername(usernameInput.value)) {
        showError(usernameInput, 'Username must be at least 4 characters.');
        isValid = false;
      }

      // Validate Password
      if (!passwordInput.value.trim()) {
        showError(passwordInput, 'Password is required.');
        isValid = false;
      } else if (!validatePassword(passwordInput.value)) {
        showError(passwordInput, 'Password must be at least 6 characters.');
        isValid = false;
      }

      if (isValid) {
        // Authenticating simulation
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Checking credentials...';

        setTimeout(() => {
          const uVal = usernameInput.value.trim();
          const pVal = passwordInput.value.trim();

          // Mock checking
          if (uVal === 'admin' && pVal === '123456') {
            // Save admin session parameters
            localStorage.setItem('userRole', 'hod');
            localStorage.setItem('userName', 'Dr. R. Poonkuzhali');
            localStorage.setItem('userDept', 'Information Technology');
            localStorage.setItem('userEmail', 'poonkuzhali.it@ksrct.ac.in');

            // Redirect HOD to dashboard page
            window.location.href = 'dashboard.html';
          } else {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-key"></i> Authenticate HOD';
            
            if (uVal !== 'admin') {
              showError(usernameInput, 'Invalid HOD username.');
            } else {
              showError(passwordInput, 'Invalid security password.');
            }
          }
        }, 1200);
      }
    });
  }

  // Forgot password button click
  const forgotBtn = document.getElementById('adminForgotBtn');
  if (forgotBtn) {
    forgotBtn.addEventListener('click', (e) => {
      e.preventDefault();
      alert('Access keys recovery coordinates are restricted. Please approach the college IT coordinator.');
    });
  }
});
