/* CURSOR */
const cursor = document.getElementById('cursor');
if (cursor && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.addEventListener('mousemove', e => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });
    document.querySelectorAll('a, button, .project-card, .skill-cat').forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hovering'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hovering'));
    });
}

/* SCROLL ANIMATIONS */
if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) observer.unobserve(e.target);
            if (e.isIntersecting) e.target.classList.add('visible');
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* SKILL BARS */
    const barObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    bar.style.width = bar.dataset.width + '%';
                });
                barObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.skill-cat').forEach(el => barObserver.observe(el));
} else {
    document.querySelectorAll('.fade-up').forEach(el => el.classList.add('visible'));
    document.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
    });
}

/* MOBILE MENU */
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
if (navToggle && navLinks) {
    const closeMenu = () => {
        navLinks.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.setAttribute('aria-label', 'Ouvrir le menu');
    };
    navToggle.addEventListener('click', () => {
        const open = navLinks.classList.toggle('open');
        navToggle.classList.toggle('open', open);
        navToggle.setAttribute('aria-expanded', String(open));
        navToggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
}

/* PROJECT FILTER */
function filterProjects(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const grid = document.getElementById('projectsGrid');
    if (grid) grid.classList.toggle('is-filtered', cat !== 'all');
    document.querySelectorAll('.project-card').forEach(card => {
        const categories = (card.dataset.cat || '').split(/\s+/);
        card.hidden = cat !== 'all' && !categories.includes(cat);
    });
}

/* CONTACT FORM */
const CONTACT_EMAIL = 'davidbocossa23@gmail.com';

function showFormStatus(text, isError = false) {
    const success = document.getElementById('formSuccess');
    success.querySelector('.form-success-text').textContent = text;
    success.classList.toggle('error', isError);
    success.classList.add('show');
}

async function handleContactForm(e) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;

    const btn = document.getElementById('formSubmit');
    const btnText = btn.querySelector('.form-submit-text');
    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim() || 'Message depuis le portfolio';
    const message = formData.get('message').trim();
    const key = formData.get('access_key');

    // Solution de secours : pas encore de clé Web3Forms → ouverture de la messagerie
    if (!key || key === 'VOTRE_CLE_WEB3FORMS') {
        const body = `Nom : ${name}\nE-mail : ${email}\n\n${message}`;
        showFormStatus('Votre application de messagerie va s’ouvrir pour envoyer le message.');
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        return;
    }

    formData.set('subject', `[Portfolio] ${subject}`);
    btn.disabled = true;
    btnText.textContent = 'Envoi en cours…';

    try {
        const res = await fetch(form.action, {
            method: 'POST',
            headers: { Accept: 'application/json' },
            body: formData
        });
        const data = await res.json();
        if (!res.ok || !data.success) throw new Error(data.message || 'Erreur');
        form.reset();
        showFormStatus('Message envoyé — je vous réponds sous 48 h !');
    } catch (err) {
        showFormStatus(`L’envoi a échoué. Écrivez-moi directement à ${CONTACT_EMAIL}.`, true);
    } finally {
        btn.disabled = false;
        btnText.textContent = 'Envoyer le message';
    }
}

/* FOOTER YEAR */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
