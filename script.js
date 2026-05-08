(function () {
    'use strict';

    const form = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const submitText = document.getElementById('submitText');
    const submitSpinner = document.getElementById('submitSpinner');
    const successAlert = document.getElementById('successAlert');
    const messageField = document.getElementById('message');
    const charCount = document.getElementById('charCount');

    const validators = {
        firstName: {
            validate: (value) => value.trim().length >= 2,
            message: 'O nome deve ter no mínimo 2 caracteres.',
        },
        lastName: {
            validate: (value) => value.trim().length >= 2,
            message: 'O apelido deve ter no mínimo 2 caracteres.',
        },
        email: {
            validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim()),
            message: 'Introduza um email válido (ex: nome@dominio.pt).',
        },
        phone: {
            validate: (value) => {
                if (!value.trim()) return true;
                return /^[\d\s\-\+\(\)]{7,20}$/.test(value.trim());
            },
            message: 'Introduza um número de telefone válido.',
        },
        subject: {
            validate: (value) => value !== '',
            message: 'Selecione um assunto.',
        },
        message: {
            validate: (value) => {
                const trimmed = value.trim();
                return trimmed.length >= 10 && trimmed.length <= 1000;
            },
            message: 'A mensagem deve ter entre 10 e 1000 caracteres.',
        },
        terms: {
            validate: (_value, field) => field.checked,
            message: 'Deve aceitar a política de privacidade para continuar.',
        },
    };

    function getErrorElement(field) {
        const container = field.closest('div');
        return container ? container.querySelector('.error-message') : null;
    }

    function showError(field, message) {
        field.classList.add('input-error');
        field.classList.remove('input-success');
        const errorEl = getErrorElement(field);
        if (errorEl) {
            errorEl.textContent = message;
            errorEl.classList.remove('hidden');
        }
    }

    function clearError(field) {
        field.classList.remove('input-error');
        field.classList.add('input-success');
        const errorEl = getErrorElement(field);
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.add('hidden');
        }
    }

    function validateField(field) {
        const validator = validators[field.name];
        if (!validator) return true;

        const value = field.type === 'checkbox' ? field.checked : field.value;
        const isValid = validator.validate(value, field);

        if (!isValid) {
            showError(field, validator.message);
            return false;
        }

        clearError(field);
        return true;
    }

    function validateForm() {
        let isFormValid = true;
        Object.keys(validators).forEach((fieldName) => {
            const field = form.elements[fieldName];
            if (field && !validateField(field)) {
                isFormValid = false;
            }
        });
        return isFormValid;
    }

    Object.keys(validators).forEach((fieldName) => {
        const field = form.elements[fieldName];
        if (!field) return;

        const eventType = field.type === 'checkbox' || field.tagName === 'SELECT' ? 'change' : 'blur';
        field.addEventListener(eventType, () => validateField(field));

        if (field.type !== 'checkbox' && field.tagName !== 'SELECT') {
            field.addEventListener('input', () => {
                if (field.classList.contains('input-error')) {
                    validateField(field);
                }
            });
        }
    });

    messageField.addEventListener('input', () => {
        charCount.textContent = messageField.value.length;
    });

    function setLoading(isLoading) {
        submitBtn.disabled = isLoading;
        submitSpinner.classList.toggle('hidden', !isLoading);
        submitText.textContent = isLoading ? 'A enviar...' : 'Enviar Mensagem';
    }

    function resetForm() {
        form.reset();
        charCount.textContent = '0';
        form.querySelectorAll('.input-error, .input-success').forEach((el) => {
            el.classList.remove('input-error', 'input-success');
        });
        form.querySelectorAll('.error-message').forEach((el) => {
            el.classList.add('hidden');
            el.textContent = '';
        });
    }

    function showSuccess() {
        successAlert.classList.remove('hidden');
        successAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(() => {
            successAlert.classList.add('hidden');
        }, 6000);
    }

    form.addEventListener('submit', async (event) => {
        event.preventDefault();

        if (!validateForm()) {
            const firstError = form.querySelector('.input-error');
            if (firstError) firstError.focus();
            return;
        }

        setLoading(true);

        try {
            // Simulação de envio (substituir por chamada real à API)
            await new Promise((resolve) => setTimeout(resolve, 1500));

            const formData = Object.fromEntries(new FormData(form));
            console.log('Dados do formulário:', formData);

            resetForm();
            showSuccess();
        } catch (error) {
            console.error('Erro ao enviar formulário:', error);
            alert('Ocorreu um erro ao enviar a mensagem. Tente novamente.');
        } finally {
            setLoading(false);
        }
    });
})();
