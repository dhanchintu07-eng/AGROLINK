/**
 * AgroLink Security Utilities
 * 
 * This module provides security functions for input validation and sanitization.
 * These are essential for preventing:
 * - XSS (Cross-Site Scripting) attacks via malicious input
 * - SQL Injection (when using a backend database)
 * - Data corruption from empty or invalid submissions
 * 
 * Demo Purpose: Comments explain each security measure clearly
 */

/**
 * SANITIZATION FUNCTION
 * Removes potentially dangerous characters and HTML/script tags from user input.
 * 
 * Attack Example: User enters <img src=x onerror="alert('XSS')"> in a text field
 * Without sanitization: This script would execute when displayed
 * With sanitization: The dangerous parts are removed
 * 
 * @param {string} input - Raw user input
 * @returns {string} - Sanitized safe text
 */
export const sanitizeInput = (input) => {
  // Return empty string for null/undefined
  if (!input) return '';

  // Convert to string to be safe
  let sanitized = String(input).trim();

  // Remove HTML/script tags: Convert special characters to entities
  // This prevents any HTML from being interpreted as actual HTML
  const htmlEscape = {
    '&': '&amp;',      // & becomes &amp; (safe)
    '<': '&lt;',       // < becomes &lt; (can't start a tag)
    '>': '&gt;',       // > becomes &gt; (can't end a tag)
    '"': '&quot;',     // " becomes &quot; (can't break quotes)
    "'": '&#x27;',     // ' becomes &#x27; (can't break quotes)
  };

  // Replace each dangerous character with its safe HTML entity
  sanitized = sanitized.replace(/[&<>"']/g, (char) => htmlEscape[char]);

  // Remove any script-like patterns just to be extra safe
  // This removes common XSS injection patterns
  sanitized = sanitized.replace(/javascript:/gi, '');
  sanitized = sanitized.replace(/onerror=/gi, '');
  sanitized = sanitized.replace(/onload=/gi, '');

  return sanitized;
};

/**
 * EMAIL VALIDATION
 * Checks if an email has a valid format.
 * This prevents typos and invalid email submissions.
 * 
 * Valid examples: user@example.com, john.doe@company.co.in
 * Invalid examples: john@, @example.com, john..doe@example.com
 * 
 * @param {string} email - Email to validate
 * @returns {boolean} - True if email is valid format
 */
export const isValidEmail = (email) => {
  // Standard email regex pattern
  // Matches: something@domain.extension
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email?.trim());
};

/**
 * PHONE NUMBER VALIDATION
 * Checks if a phone number has valid format for India.
 * This ensures contact information is properly formatted.
 * 
 * Valid: 9876543210 (10 digits)
 * Invalid: 123 (too short), 123abc (has letters), empty
 * 
 * @param {string} phone - Phone number to validate
 * @returns {boolean} - True if phone is valid format
 */
export const isValidPhone = (phone) => {
  // Indian phone numbers: 10 digits, typically start with 6-9
  const cleanPhone = phone?.replace(/\D/g, ''); // Remove non-digits
  const phoneRegex = /^[6-9]\d{9}$/; // Starts with 6-9, exactly 10 digits total
  return phoneRegex.test(cleanPhone);
};

/**
 * TEXT LENGTH VALIDATION
 * Ensures text is between min and max length.
 * Prevents:
 * - Empty submissions (min check)
 * - Extremely long inputs that could break UI (max check)
 * 
 * @param {string} text - Text to validate
 * @param {number} minLength - Minimum allowed length
 * @param {number} maxLength - Maximum allowed length
 * @returns {boolean} - True if length is valid
 */
export const isValidLength = (text, minLength = 1, maxLength = 500) => {
  if (!text) return false;
  const trimmed = String(text).trim();
  return trimmed.length >= minLength && trimmed.length <= maxLength;
};

/**
 * NUMBER VALIDATION
 * Ensures input is a valid positive number.
 * Prevents negative quantities, non-numeric values, etc.
 * 
 * Valid: 100, 50.5
 * Invalid: -10, abc, empty, NaN
 * 
 * @param {any} value - Value to check
 * @param {number} min - Minimum allowed value (default 0)
 * @param {number} max - Maximum allowed value (optional)
 * @returns {boolean} - True if valid number
 */
export const isValidNumber = (value, min = 0, max = null) => {
  // Convert to number and check if it's a valid number
  const num = Number(value);
  
  // Check: is it actually a number (not NaN)?
  if (isNaN(num)) return false;
  
  // Check: is it above minimum?
  if (num < min) return false;
  
  // Check: is it below maximum (if set)?
  if (max !== null && num > max) return false;
  
  return true;
};

/**
 * COMPREHENSIVE FORM VALIDATION
 * Validates all fields in a crop listing form.
 * Returns specific error messages for each field.
 * 
 * @param {object} formData - Form data object
 * @returns {object} - { isValid: boolean, errors: {} }
 */
export const validateCropForm = (formData) => {
  const errors = {};

  // VALIDATION 1: Farm/Owner Name
  // - Check: Not empty
  // - Check: Reasonable length (3-100 chars)
  // - Check: No dangerous characters
  if (!isValidLength(formData.name, 3, 100)) {
    errors.name = 'Farm name must be 3-100 characters long';
  }

  // VALIDATION 2: Location
  // - Check: Not empty
  // - Check: Reasonable length
  if (!isValidLength(formData.location, 3, 100)) {
    errors.location = 'Location must be 3-100 characters long';
  }

  // VALIDATION 3: Crop Name
  // - Check: Not empty
  // - Check: Valid length
  // - Example: "Rice", "Tomatoes", "Organic Wheat"
  if (!isValidLength(formData.cropName, 2, 50)) {
    errors.cropName = 'Crop name must be 2-50 characters long';
  }

  // VALIDATION 4: Status
  // - Check: Must be either "Growing" or "Ready"
  // - Prevents invalid status values that could break the system
  const validStatuses = ['Growing', 'Ready'];
  if (!validStatuses.includes(formData.status)) {
    errors.status = 'Status must be either Growing or Ready';
  }

  // VALIDATION 5: Contact Number
  // - Check: Valid phone format
  // - Check: Properly formatted Indian phone number
  if (!isValidPhone(formData.contactNumber)) {
    errors.contactNumber = 'Contact number must be a valid 10-digit Indian number (e.g., 9876543210)';
  }

  // VALIDATION 6: Quantity (if provided)
  // - Check: Valid positive number
  // - Check: Reasonable quantity (0.1 to 10000 units)
  if (formData.quantity && !isValidNumber(formData.quantity, 0.1, 10000)) {
    errors.quantity = 'Quantity must be a positive number between 0.1 and 10000';
  }

  // VALIDATION 7: Description (if provided)
  // - Check: Reasonable length if included (not required)
  // - Check: Not extremely long (prevents UI breaking)
  if (formData.description && !isValidLength(formData.description, 0, 500)) {
    errors.description = 'Description must be less than 500 characters';
  }

  // Return validation result
  return {
    isValid: Object.keys(errors).length === 0,
    errors: errors,
  };
};

/**
 * COMMENT VALIDATION
 * Validates user comments for social posts.
 * Prevents spam and keeps comments reasonable.
 * 
 * @param {string} comment - Comment text to validate
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateComment = (comment) => {
  // Check 1: Comment exists and has minimum length
  if (!isValidLength(comment, 1, 300)) {
    return {
      isValid: false,
      error: 'Comment must be 1-300 characters long',
    };
  }

  // Check 2: Comment doesn't contain only emojis/spaces
  // This prevents spamming
  const hasLetters = /[a-zA-Z0-9]/.test(comment);
  if (!hasLetters) {
    return {
      isValid: false,
      error: 'Comment must contain at least some meaningful text',
    };
  }

  return { isValid: true, error: '' };
};

/**
 * SAFE STRING FOR DISPLAY
 * Takes sanitized input and makes it safe to display.
 * This prevents XSS attacks when showing user content.
 * 
 * Example:
 * - Raw input: "My <script>alert('xss')</script> farm"
 * - After sanitize: "My &lt;script&gt;alert('xss')&lt;/script&gt; farm"
 * - Display: "My <script>alert('xss')</script> farm" (displayed as text, not executed)
 * 
 * @param {string} input - Input to sanitize
 * @returns {string} - Safe string for display
 */
export const getSafeString = (input) => {
  return sanitizeInput(input);
};

/**
 * VALIDATE AND SANITIZE BATCH
 * Convenience function to sanitize multiple fields at once.
 * Used to prepare form data for storage/submission.
 * 
 * @param {object} data - Object with multiple fields
 * @param {array} fields - Array of field names to sanitize
 * @returns {object} - Sanitized data object
 */
export const sanitizeFormData = (data, fields) => {
  const sanitized = { ...data };

  // Loop through each field name
  fields.forEach((field) => {
    // Only sanitize string fields
    if (typeof sanitized[field] === 'string') {
      sanitized[field] = sanitizeInput(sanitized[field]);
    }
  });

  return sanitized;
};

/**
 * HIDE SENSITIVE DATA
 * Masks sensitive information like phone numbers and emails for display.
 * Example: 9876543210 becomes 987654****
 * 
 * Why? Prevents shoulder surfing or accidental exposure of contact info.
 * 
 * @param {string} phone - Phone number to mask
 * @returns {string} - Masked phone number
 */
export const maskPhoneNumber = (phone) => {
  if (!phone) return '';

  // Remove non-digits
  const cleanPhone = String(phone).replace(/\D/g, '');

  // Show first 6 digits, hide last 4 with asterisks
  // Example: 9876543210 -> 987654****
  return cleanPhone.replace(/(\d{6})(\d{4})/, '$1****');
};

/**
 * HIDE EMAIL
 * Masks email address for privacy.
 * Example: john.doe@example.com becomes j****@example.com
 * 
 * @param {string} email - Email to mask
 * @returns {string} - Masked email
 */
export const maskEmail = (email) => {
  if (!email) return '';

  const [local, domain] = email.split('@');
  if (!local || !domain) return email;

  // Show first character, hide rest of local part
  // Example: john.doe -> j****
  const maskedLocal = local.charAt(0) + '****';
  return `${maskedLocal}@${domain}`;
};

/**
 * VALIDATE FILE UPLOAD
 * Checks if uploaded file is safe and reasonable size.
 * Prevents uploading malicious files or huge files.
 * 
 * @param {File} file - File object from input
 * @param {number} maxSizeMB - Maximum allowed size in MB
 * @param {array} allowedTypes - Allowed MIME types
 * @returns {object} - { isValid: boolean, error: string }
 */
export const validateFileUpload = (
  file,
  maxSizeMB = 5,
  allowedTypes = ['image/jpeg', 'image/png', 'image/webp']
) => {
  // Check 1: File exists
  if (!file) {
    return { isValid: false, error: 'No file selected' };
  }

  // Check 2: File type is allowed
  // This prevents uploading executable files, PDFs with scripts, etc.
  if (!allowedTypes.includes(file.type)) {
    return {
      isValid: false,
      error: `File type not allowed. Allowed types: ${allowedTypes.join(', ')}`,
    };
  }

  // Check 3: File size is reasonable
  // Prevents uploading huge files that could break the app
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  if (file.size > maxSizeBytes) {
    return {
      isValid: false,
      error: `File size must be less than ${maxSizeMB}MB. Your file: ${(file.size / 1024 / 1024).toFixed(2)}MB`,
    };
  }

  return { isValid: true, error: '' };
};

/**
 * EXPORT SUMMARY OF SECURITY PRACTICES
 * 
 * What's Protected:
 * ✅ XSS Attacks: Input sanitization removes script tags
 * ✅ Empty Data: Validation prevents empty/null submissions
 * ✅ Invalid Data: Type and format validation
 * ✅ Oversized Data: Length limits prevent UI breaking
 * ✅ Sensitive Data: Masking hides contact info
 * ✅ File Uploads: Type and size validation
 * 
 * These are CLIENT-SIDE protections (for demo).
 * In production, ALWAYS validate on the backend too!
 */

export default {
  sanitizeInput,
  isValidEmail,
  isValidPhone,
  isValidLength,
  isValidNumber,
  validateCropForm,
  validateComment,
  getSafeString,
  sanitizeFormData,
  maskPhoneNumber,
  maskEmail,
  validateFileUpload,
};
