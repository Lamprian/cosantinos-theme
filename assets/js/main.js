/*
 * Cosantinos Theme
 * Navigation, section transitions, gallery controls and optional form delivery.
 * Author: A.Lamprianidis
 */
(() => {
    'use strict';

    // Keep the mobile toggle and its accessible state in sync at the CSS breakpoint.
    function setupMenu() {
        const header = document.querySelector('#header');
        const button = header?.querySelector('.menu-toggle');
        if (!button) return;
        const mobile = matchMedia('(max-width: 736px)');

        function toggle(open) {
            button.setAttribute('aria-expanded', String(open));
            header.classList.toggle('expanded', open);
        }

        function reset() {
            toggle(false);
            button.hidden = !mobile.matches;
        }

        reset();
        mobile.addEventListener('change', reset);
        button.addEventListener('click', () => toggle(!header.classList.contains('expanded')));
        document.addEventListener('click', event => {
            if (!header.contains(event.target) || event.target.closest('a')) toggle(false);
        });
        document.addEventListener('focusin', event => {
            if (!header.contains(event.target)) toggle(false);
        });
        header.addEventListener('keydown', event => {
            if (event.key === 'Escape' && header.classList.contains('expanded')) {
                toggle(false);
                button.focus();
            }
        });
    }

    // Skip motion on small screens and respect changes to the system motion preference.
    function setupTransitions() {
        if (!('IntersectionObserver' in window)) return;
        const motion = matchMedia('(min-width: 737px) and (prefers-reduced-motion: no-preference)');
        const sections = document.querySelectorAll('.style1, .style2, .gallery, #contact');
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                entry.target.classList.toggle('inactive', motion.matches && !entry.isIntersecting);
            }
        }, { rootMargin: '-80px 0px -80px 0px' });

        function update() {
            observer.disconnect();
            for (const section of sections) {
                section.classList.remove('inactive');
                if (motion.matches) observer.observe(section);
            }
        }
        motion.addEventListener('change', update);
        update();
    }

    // Use one dialog for the entire collection. The browser handles Escape and focus return.
    function setupGallery() {
        const items = [...document.querySelectorAll('.gallery a')];
        const dialog = document.querySelector('.lightbox');
        // Keep ordinary image links working when native dialogs are unavailable.
        if (!items.length || !dialog?.showModal) return;
        const image = dialog.querySelector('img');
        const caption = dialog.querySelector('figcaption');
        let index = 0;
        let swipe;

        function show(position) {
            // Wrap around when moving past the first or last image.
            index = (position + items.length) % items.length;
            const item = items[index];
            image.alt = item.querySelector('img').alt;
            image.src = item.href;
            caption.textContent = image.alt + ' · ' + (index + 1) + ' / ' + items.length;
        }

        items.forEach((item, position) => {
            item.setAttribute('aria-haspopup', 'dialog');
            item.addEventListener('click', event => {
                if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
                event.preventDefault();
                show(position);
                dialog.showModal();
                document.documentElement.classList.add('gallery-open');
            });
        });

        dialog.querySelector('.prev').addEventListener('click', () => show(index - 1));
        dialog.querySelector('.next').addEventListener('click', () => show(index + 1));
        dialog.querySelector('.close').addEventListener('click', () => dialog.close());
        dialog.addEventListener('click', event => {
            if (event.target === dialog) dialog.close();
        });
        dialog.addEventListener('close', () => {
            document.documentElement.classList.remove('gallery-open');
        });
        dialog.addEventListener('keydown', event => {
            if (event.key === 'ArrowLeft') show(index - 1);
            if (event.key === 'ArrowRight') show(index + 1);
        });
        image.addEventListener('error', () => {
            caption.textContent = 'Image unavailable';
        });
        image.addEventListener('touchstart', event => {
            swipe = event.touches.length === 1 ? event.touches[0] : null;
        }, { passive: true });
        image.addEventListener('touchend', event => {
            if (!swipe) return;
            const dx = event.changedTouches[0].clientX - swipe.clientX;
            const dy = event.changedTouches[0].clientY - swipe.clientY;
            // Ignore small movements and vertical gestures.
            if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) show(index - Math.sign(dx));
            swipe = null;
        }, { passive: true });
    }

    // Leave delivery disabled until the site owner supplies a destination.
    function setupContact() {
        const form = document.querySelector('#contact form');
        if (!form) return;
        const button = form.querySelector('[type="submit"]');
        const note = form.querySelector('.form-note');
        const endpoint = form.getAttribute('action')?.trim();
        const recipient = form.dataset.recipient?.trim();
        // A configured endpoint takes precedence over the local email client.
        if (endpoint && endpoint !== '#') {
            button.disabled = false;
            note.hidden = true;
            return;
        }
        const ready = /^[^@\s?&#]+@[^@\s?&#]+\.[^@\s?&#]+$/.test(recipient || '');
        if (ready) {
            button.disabled = false;
            button.value = 'Open Email App';
            note.textContent = 'Review and send the message in your email app.';
        }
        form.addEventListener('submit', event => {
            event.preventDefault();
            if (!ready) return;
            const data = new FormData(form);
            const body = [data.get('name'), data.get('email'), '', data.get('message')].join('\r\n');
            location.href = 'mailto:' + recipient + '?subject=Website%20contact&body=' + encodeURIComponent(body);
        });
    }

    setupMenu();
    setupGallery();
    setupContact();
    setupTransitions();
})();
