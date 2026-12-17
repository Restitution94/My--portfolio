document.addEventListener('DOMContentLoaded', function () {

    /* ---------- 1. Mobile navigation menu ---------- */
    var navToggle = document.getElementById('navToggle');
    var navLinks = document.getElementById('navLinks');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', function () {
            var isOpen = navLinks.classList.toggle('open');
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });
    }

    /* ---------- 2. Contact form validation ---------- */
    var form = document.getElementById('contactForm');

    if (form) {
        form.addEventListener('submit', function (event) {
            var fullName = form.elements['full_name'];
            var email = form.elements['email'];
            var subject = form.elements['subject'];
            var message = form.elements['message'];
            var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            var valid = true;

            clearErrors(form);

            if (fullName.value.trim() === '') {
                showError(fullName, 'Please enter your full name.');
                valid = false;
            }
            if (!emailPattern.test(email.value.trim())) {
                showError(email, 'Please enter a valid email address.');
                valid = false;
            }
            if (subject.value.trim() === '') {
                showError(subject, 'Please enter a subject.');
                valid = false;
            }
            if (message.value.trim().length < 10) {
                showError(message, 'Your message should be at least 10 characters.');
                valid = false;
            }

            if (!valid) {
                event.preventDefault();
            }
        });
    }

    function showError(field, text) {
        field.classList.add('input-error');
        var note = document.createElement('small');
        note.className = 'error-text';
        note.textContent = text;
        field.parentNode.appendChild(note);
    }

    function clearErrors(formElement) {
        formElement.querySelectorAll('.error-text').forEach(function (el) {
            el.remove();
        });
        formElement.querySelectorAll('.input-error').forEach(function (el) {
            el.classList.remove('input-error');
        });
    }

    /* ---------- 3. Back to top button ---------- */
    var topButton = document.createElement('button');
    topButton.id = 'backToTop';
    topButton.setAttribute('aria-label', 'Back to top');
    topButton.innerHTML = '&uarr;';
    document.body.appendChild(topButton);

    window.addEventListener('scroll', function () {
        if (window.scrollY > 300) {
            topButton.classList.add('show');
        } else {
            topButton.classList.remove('show');
        }
    });

    topButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

});