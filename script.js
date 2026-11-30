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

/* PROJECT FILTER */
function filterProjects(cat, btn) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('.project-card').forEach(card => {
        const categories = (card.dataset.cat || '').split(/\s+/);
        card.hidden = cat !== 'all' && !categories.includes(cat);
    });
}

/* CONTACT FORM */
function handleContactForm(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const success = document.getElementById('formSuccess');
    const formData = new FormData(form);
    const name = formData.get('name').trim();
    const email = formData.get('email').trim();
    const subject = formData.get('subject').trim() || 'Message depuis le portfolio';
    const message = formData.get('message').trim();
    const body = `Nom : ${name}\nE-mail : ${email}\n\n${message}`;
    const mailto = `mailto:davidbocossa23@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    success.querySelector('.form-success-text').textContent =
        'Votre application de messagerie va s’ouvrir pour envoyer le message.';
    success.classList.add('show');
    window.location.href = mailto;
}