/* ============================================================
   form.js — Form validation + double-submit prevention
   好糧 低脂x纖食x手作
   (Reserved for future contact form integration)
   ============================================================ */

export function initForms() {
  const forms = document.querySelectorAll('form[data-validate]');
  forms.forEach(form => setupForm(form));
}

function setupForm(form) {
  let submitting = false;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (submitting) return;

    const valid = validateForm(form);
    if (!valid) return;

    submitting = true;
    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = '傳送中...';
    }

    // Simulate submit — replace with real fetch() if backend added
    setTimeout(() => {
      showSuccess(form);
      submitting = false;
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = '送出';
      }
    }, 1200);
  });
}

function validateForm(form) {
  let valid = true;
  const fields = form.querySelectorAll('[required]');

  fields.forEach(field => {
    clearError(field);
    const value = field.value.trim();

    if (!value) {
      showError(field, '此欄位為必填');
      valid = false;
      return;
    }

    if (field.type === 'email' && !isValidEmail(value)) {
      showError(field, '請輸入有效的電子郵件地址');
      valid = false;
    }

    if (field.type === 'tel' && !isValidPhone(value)) {
      showError(field, '請輸入有效的電話號碼');
      valid = false;
    }
  });

  return valid;
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function isValidPhone(value) {
  return /^[\d\s\-+()]{7,20}$/.test(value);
}

function showError(field, message) {
  field.setAttribute('aria-invalid', 'true');
  field.classList.add('input--error');
  const errorEl = document.createElement('p');
  errorEl.className = 'field-error';
  errorEl.textContent = message;
  errorEl.setAttribute('role', 'alert');
  field.insertAdjacentElement('afterend', errorEl);
}

function clearError(field) {
  field.removeAttribute('aria-invalid');
  field.classList.remove('input--error');
  const next = field.nextElementSibling;
  if (next && next.classList.contains('field-error')) {
    next.remove();
  }
}

function showSuccess(form) {
  form.innerHTML = `
    <div class="form-success" role="status">
      <p style="font-size:2rem;">✅</p>
      <p style="font-weight:700;color:var(--color-primary);margin-top:8px;">訊息已送出！</p>
      <p style="color:var(--color-text-muted);font-size:0.875rem;margin-top:4px;">我們會盡快與您聯繫，謝謝！</p>
    </div>
  `;
}
