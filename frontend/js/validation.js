/* ==========================================================================
   HOD ASSIST - ENTERPRISE VALIDATION UTILITIES (validation.js)
   ========================================================================== */

/**
 * Validates a standard username format (at least 4 characters)
 * @param {string} username 
 * @returns {boolean}
 */
function validateUsername(username) {
  return username.trim().length >= 4;
}

/**
 * Validates password criteria (minimum 6 characters)
 * @param {string} password 
 * @returns {boolean}
 */
function validatePassword(password) {
  return password.length >= 6;
}

/**
 * Displays validation error styling
 * @param {HTMLElement} inputElement 
 * @param {string} errorMessage 
 */
function showError(inputElement, errorMessage) {
  const container = inputElement.closest('.form-field-group');
  if (container) {
    container.classList.add('input-error');
    const errorText = container.querySelector('.validation-error-label');
    if (errorText) {
      errorText.textContent = errorMessage;
      errorText.style.display = 'block';
    }
  }
}

/**
 * Clears error states from a single input
 * @param {HTMLElement} inputElement 
 */
function clearError(inputElement) {
  const container = inputElement.closest('.form-field-group');
  if (container) {
    container.classList.remove('input-error');
    const errorText = container.querySelector('.validation-error-label');
    if (errorText) {
      errorText.style.display = 'none';
      errorText.textContent = '';
    }
  }
}

/**
 * Clears validation statuses from an entire form
 * @param {HTMLFormElement} formElement 
 */
function clearFormErrors(formElement) {
  const groups = formElement.querySelectorAll('.form-field-group');
  groups.forEach(group => {
    group.classList.remove('input-error');
    const errorText = group.querySelector('.validation-error-label');
    if (errorText) {
      errorText.style.display = 'none';
      errorText.textContent = '';
    }
  });
}
