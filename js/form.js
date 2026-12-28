/**
 * form.js — Kiểm tra hợp lệ biểu mẫu liên hệ bằng JavaScript thuần.
 * Không gửi dữ liệu thực tế (chưa có backend), hiển thị thông báo đúng yêu cầu đề bài.
 */
function initContactForm() {
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('contact-name-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập họ tên (không chỉ chứa khoảng trắng).';
        return '';
      }
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('contact-email-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập địa chỉ email.';
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        if (!emailPattern.test(value)) return 'Email chưa đúng định dạng cơ bản (ví dụ: ten@domain.com).';
        return '';
      }
    },
    subject: {
      input: document.getElementById('contact-subject'),
      error: document.getElementById('contact-subject-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập chủ đề.';
        if (value.length < 5) return 'Chủ đề cần có ít nhất 5 ký tự.';
        return '';
      }
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('contact-message-error'),
      validate(value) {
        if (!value) return 'Vui lòng nhập nội dung tin nhắn.';
        if (value.length < 20) return 'Nội dung cần có ít nhất 20 ký tự.';
        return '';
      }
    }
  };

  function validateField(field) {
    if (!field.input || !field.error) return true;
    const trimmedValue = field.input.value.trim();
    const errorMessage = field.validate(trimmedValue);

    field.error.textContent = errorMessage;
    if (errorMessage) {
      field.input.setAttribute('aria-invalid', 'true');
      return false;
    }

    field.input.removeAttribute('aria-invalid');
    return true;
  }

  // Kiểm tra khi rời khỏi trường (blur) và xóa lỗi ngay khi người dùng sửa hợp lệ (input)
  Object.values(fields).forEach((field) => {
    if (!field.input) return;

    field.input.addEventListener('blur', () => {
      validateField(field);
    });

    field.input.addEventListener('input', () => {
      if (field.input.getAttribute('aria-invalid') === 'true') {
        validateField(field);
      }
      if (statusEl.textContent) {
        statusEl.textContent = '';
        statusEl.classList.remove('is-success');
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    let firstInvalidInput = null;
    let isFormValid = true;

    Object.values(fields).forEach((field) => {
      const valid = validateField(field);
      if (!valid) {
        isFormValid = false;
        if (!firstInvalidInput && field.input) {
          firstInvalidInput = field.input;
        }
      }
    });

    if (!isFormValid) {
      statusEl.textContent = '';
      statusEl.classList.remove('is-success');
      if (firstInvalidInput) firstInvalidInput.focus();
      return;
    }

    // Thông báo nguyên văn theo mục 2.7 của đề bài
    statusEl.textContent = 'Dữ liệu đã nhập hợp lệ. Đây là biểu mẫu mô phỏng, thông tin chưa được gửi.';
    statusEl.classList.add('is-success');
    form.reset();
  });
}
