(() => {
    'use strict';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // ── NAV SCROLL STATE + BACK-TO-TOP ──
    const nav = document.getElementById('nav');
    const btt = document.getElementById('btt');
    const onScroll = () => {
        const y = window.scrollY;
        nav.classList.toggle('scrolled', y > 50);
        if (btt) btt.classList.toggle('show', y > 400);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // ── MOBILE NAV ──
    const ham = document.getElementById('ham');
    const mobileNav = document.getElementById('mobileNav');

    function setMenu(open) {
        ham.setAttribute('aria-expanded', String(open));
        ham.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        document.body.classList.toggle('menu-open', open);
        if (open) {
            mobileNav.hidden = false;
            mobileNav.classList.add('open');
            mobileNav.querySelector('a').focus();
        } else {
            mobileNav.classList.remove('open');
            // Hide after the fade so links leave the tab order
            setTimeout(() => { if (!mobileNav.classList.contains('open')) mobileNav.hidden = true; }, 350);
        }
    }
    ham.addEventListener('click', () => setMenu(ham.getAttribute('aria-expanded') !== 'true'));
    mobileNav.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && ham.getAttribute('aria-expanded') === 'true') {
            setMenu(false);
            ham.focus();
        }
    });
    // Close the overlay if the viewport grows past the mobile breakpoint
    window.matchMedia('(min-width: 1025px)').addEventListener('change', e => { if (e.matches) setMenu(false); });

    // ── MARQUEE (built here so the markup holds one accessible list) ──
    const track = document.querySelector('.marquee-track');
    const items = [...document.querySelectorAll('.marquee-wrap .visually-hidden li')].map(li => li.textContent);
    if (track && items.length) {
        const copies = reduceMotion ? 1 : 2;
        for (let c = 0; c < copies; c++) {
            items.forEach(text => {
                const div = document.createElement('div');
                div.className = 'marquee-item';
                div.textContent = text;
                track.appendChild(div);
            });
        }
    }

    // ── REVEAL ON SCROLL ──
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && !reduceMotion) {
        const observer = new IntersectionObserver(entries => {
            entries.filter(e => e.isIntersecting).forEach((e, i) => {
                setTimeout(() => e.target.classList.add('visible'), i * 80);
                observer.unobserve(e.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
        reveals.forEach(el => observer.observe(el));
    } else {
        reveals.forEach(el => el.classList.add('visible'));
    }

    // ── COUNTERS (markup holds the final value; animate from 0) ──
    function animateCount(el, target, duration = 2000) {
        let start;
        const step = ts => {
            if (start === undefined) start = ts;
            const progress = Math.min((ts - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            el.textContent = progress < 1 ? Math.floor(eased * target) : target;
            if (progress < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
    }
    if ('IntersectionObserver' in window && !reduceMotion) {
        const countObs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    animateCount(e.target, parseInt(e.target.dataset.target, 10));
                    countObs.unobserve(e.target);
                }
            });
        }, { threshold: 0.5 });
        document.querySelectorAll('.count').forEach(c => countObs.observe(c));
    }

    // ── SERVICE MODAL ──
    const serviceDetails = {
        '1': {
            title: 'Financial Advisory & Strategy',
            description: 'Our strategy team provides the architectural blueprint for your financial future. We specialize in complex DCF modeling, strategic cost optimization, and multi-scenario forecasting.',
            highlights: ['Capital Allocation Strategy', 'Scenario Analysis & Stress Testing', 'Restructuring & Turnaround Advisory']
        },
        '2': {
            title: 'Corporate Finance Services',
            description: 'From Series A to IPO, we manage the lifecycle of capital. Our M&A advisory focuses on value creation and seamless integration.',
            highlights: ['Debt & Equity Capital Raising', 'Buy-side & Sell-side M&A', 'Due Diligence Execution', 'IPO Readiness']
        },
        '3': {
            title: 'Accounting & Reporting Advisory',
            description: 'We help finance teams produce reliable, decision-ready financial information and meet reporting obligations with confidence — from first-time IFRS adoption to complex group consolidations.',
            highlights: ['IFRS Implementation & Conversion', 'Audit Readiness & Support', 'Group Consolidation & Reporting', 'Accounting Policy & Process Design']
        },
        '4': {
            title: 'Tax Advisory & Compliance',
            description: 'Practical, compliant tax structuring that manages exposure and supports growth, grounded in Nigerian and international tax rules.',
            highlights: ['Corporate Tax Planning & Compliance', 'Transfer Pricing Documentation', 'International Tax Structuring', 'Tax Health Checks & Dispute Support']
        },
        '5': {
            title: 'Risk Management & Governance',
            description: 'We design risk and governance frameworks that protect value, satisfy regulators and boards, and help leadership make better-informed decisions.',
            highlights: ['Enterprise Risk Management Frameworks', 'Internal Audit (Outsourced & Co-sourced)', 'Board & Corporate Governance Reviews', 'Fraud Risk Assessment & Prevention']
        },
        '6': {
            title: 'Treasury & Financial Management',
            description: 'Stronger liquidity, lower funding costs and better-controlled financial risk, through disciplined treasury practice tailored to volatile markets.',
            highlights: ['Cash Flow Forecasting & Working Capital', 'FX Risk Management & Hedging Strategy', 'Treasury Policy & Operating Model', 'Banking Relationship Optimization']
        },
        '7': {
            title: 'Performance Management & Analytics',
            description: 'We turn financial and operational data into clear performance insight, so leadership can see what drives results and act on it.',
            highlights: ['KPI Frameworks & Executive Dashboards', 'Balanced Scorecard Design', 'Profitability & Cost-to-Serve Analysis', 'Budgeting & Rolling Forecasts']
        },
        '8': {
            title: 'Investment & Wealth Advisory',
            description: 'Disciplined investment strategy and wealth structuring for institutions, family offices and high-net-worth clients, focused on long-term preservation and growth.',
            highlights: ['Investment Policy & Portfolio Strategy', 'Strategic Asset Allocation', 'Estate & Succession Planning', 'Investment Due Diligence']
        },
        '9': {
            title: 'Business Transformation & Digital Finance',
            description: 'We modernize the finance function — selecting and implementing the right systems, automating routine work and building the capabilities to sustain the change.',
            highlights: ['ERP Selection & Implementation Advisory', 'Process Automation (RPA & AI)', 'Finance Operating Model Redesign', 'Digital Finance Strategy & Roadmaps']
        },
        '10': {
            title: 'Project & Infrastructure Finance',
            description: 'From feasibility to financial close, we structure and model complex infrastructure and capital projects, including public-private partnerships.',
            highlights: ['Feasibility Studies & Business Cases', 'Project Finance Modeling', 'PPP Transaction Advisory', 'Lender & Investor Engagement']
        },
        '11': {
            title: 'SME & Startup Advisory',
            description: 'Hands-on support that gives founders and growing businesses the financial clarity, structure and investor readiness they need to scale.',
            highlights: ['Fundraising & Investor Readiness', 'Business Plans & Financial Models', 'Pricing Strategy', 'Nigeria Market Entry Support']
        },
        '12': {
            title: 'Specialized Advisory',
            description: 'Deep sector and technical expertise for situations that need a specialist, across energy, financial technology, sustainability and investigations.',
            highlights: ['Oil & Gas Finance & Fiscal Advisory', 'Fintech Strategy & Regulatory Readiness', 'ESG & Sustainability Reporting', 'Forensic Accounting & Investigations']
        }
    };

    const modal = document.getElementById('serviceModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');
    const modalList = document.getElementById('modalHighlights');
    const modalCta = document.getElementById('modalCta');
    let lastTrigger = null;

    function openServiceModal(id, trigger) {
        const card = trigger.closest('.service-card');
        const details = serviceDetails[id] || {
            title: card.querySelector('h3').textContent,
            description: card.querySelector('p').textContent,
            highlights: []
        };
        modalTitle.textContent = details.title;
        modalDesc.textContent = details.description;
        modalList.replaceChildren(...details.highlights.map(h => {
            const li = document.createElement('li');
            li.textContent = h;
            return li;
        }));
        modalCta.dataset.service = details.title;
        lastTrigger = trigger;
        document.body.classList.add('modal-open');
        if (typeof modal.showModal === 'function') {
            modal.showModal();
        } else {
            modal.setAttribute('open', '');
        }
        modal.querySelector('.close-modal').focus();
    }

    function closeServiceModal() {
        if (typeof modal.close === 'function' && modal.open) modal.close();
        else modal.removeAttribute('open');
    }

    // 'close' fires for Escape, the close button and programmatic close alike
    modal.addEventListener('close', () => {
        document.body.classList.remove('modal-open');
        if (lastTrigger) lastTrigger.focus({ preventScroll: true });
    });

    document.querySelectorAll('.service-more').forEach(btn => {
        btn.addEventListener('click', () => openServiceModal(btn.dataset.service, btn));
    });
    modal.querySelector('.close-modal').addEventListener('click', closeServiceModal);
    // Click on the backdrop (outside the content box) closes the dialog
    modal.addEventListener('click', e => { if (e.target === modal) closeServiceModal(); });

    modalCta.addEventListener('click', e => {
        e.preventDefault();
        const service = modalCta.dataset.service;
        lastTrigger = null;
        closeServiceModal();
        const select = document.getElementById('f-service');
        const match = [...select.options].find(o => o.text === service);
        if (match) select.value = match.value;
        document.getElementById('contact').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
        document.getElementById('f-first').focus({ preventScroll: true });
    });

    // ── CONTACT FORM ──
    const form = document.getElementById('mainForm');
    const statusEl = document.getElementById('formStatus');
    const submitBtn = form.querySelector('.btn-submit');
    const submitLabel = submitBtn.textContent;
    // The address the form posts to (set from findme/data.js by sync-data.js)
    const CONTACT_EMAIL = decodeURIComponent(form.getAttribute('action').split('/').pop());
    // FormSubmit's AJAX endpoint mirrors the form's plain POST action
    const endpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');

    const messages = {
        first_name: { valueMissing: 'Please enter your first name.' },
        last_name: { valueMissing: 'Please enter your last name.' },
        email: {
            valueMissing: 'Please enter your email address.',
            typeMismatch: 'Please enter a valid email address, e.g. name@company.com.'
        },
        service_area: { valueMissing: 'Please choose the practice your enquiry relates to.' },
        message: {
            valueMissing: 'Please tell us a little about your needs.',
            tooShort: 'Please add a little more detail (at least 10 characters).'
        },
        consent: { valueMissing: 'Please confirm we may use your details to respond.' }
    };

    function errorFor(field) {
        const v = field.validity;
        if (v.valid) return '';
        const m = messages[field.name] || {};
        if (v.valueMissing) return m.valueMissing || 'This field is required.';
        if (v.typeMismatch) return m.typeMismatch || 'Please check this value.';
        if (v.tooShort) return m.tooShort || 'Please add a little more detail.';
        if (v.tooLong) return 'This is longer than we can accept.';
        return field.validationMessage;
    }

    function showFieldState(field) {
        const errEl = document.getElementById(field.id + '-err');
        // Treat whitespace-only answers as empty
        if (field.required && field.type !== 'checkbox' && field.value && !field.value.trim()) field.value = '';
        const msg = errorFor(field);
        field.setAttribute('aria-invalid', msg ? 'true' : 'false');
        if (errEl) errEl.textContent = msg;
        return !msg;
    }

    const fields = [...form.querySelectorAll('input[required], select[required], textarea[required]')];
    fields.forEach(field => {
        // Validate on leave; re-validate live once a field has shown an error
        field.addEventListener('blur', () => { if (field.value || field.type === 'checkbox') showFieldState(field); });
        field.addEventListener('input', () => { if (field.getAttribute('aria-invalid') === 'true') showFieldState(field); });
        field.addEventListener('change', () => { if (field.getAttribute('aria-invalid') === 'true') showFieldState(field); });
    });

    function setStatus(type, html) {
        statusEl.className = 'form-status' + (type ? ' is-' + type : '');
        statusEl.innerHTML = html;
    }

    form.addEventListener('submit', async e => {
        e.preventDefault();
        setStatus('', '');

        const invalid = fields.filter(f => !showFieldState(f));
        if (invalid.length) {
            invalid[0].focus();
            setStatus('error', `Please correct the highlighted field${invalid.length > 1 ? 's' : ''} and try again.`);
            return;
        }

        const data = Object.fromEntries(new FormData(form).entries());
        if (data._honey) { // bot filled the hidden field: pretend success, send nothing
            form.reset();
            setStatus('success', 'Thank you — your enquiry has been received.');
            return;
        }
        data._replyto = data.email;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';

        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 15000);
        try {
            const res = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
                body: JSON.stringify(data),
                signal: controller.signal
            });
            const body = await res.json().catch(() => ({}));
            if (!res.ok || String(body.success) !== 'true') {
                // The form service answered but refused the message (e.g. form not yet activated)
                const rejected = new Error(body.message || `The form service returned an error (HTTP ${res.status}).`);
                rejected.serverReason = true;
                throw rejected;
            }
            form.reset();
            fields.forEach(f => f.removeAttribute('aria-invalid'));
            setStatus('success', `<strong>Thank you, ${escapeHtml(data.first_name)}.</strong> Your enquiry has been sent, and a confirmation email is on its way to ${escapeHtml(data.email)}. An advisor will reply shortly.`);
            statusEl.focus?.();
        } catch (err) {
            const subject = encodeURIComponent('Enquiry: ' + (data.service_area || 'General'));
            const bodyText = encodeURIComponent(
                `${data.message}\n\n— ${data.first_name} ${data.last_name}${data.company ? ', ' + data.company : ''}\n${data.email}`
            );
            let reason;
            if (err.serverReason) {
                reason = `The form service said: “${escapeHtml(err.message)}” Please try again later, `;
            } else if (err.name === 'AbortError') {
                reason = 'The request timed out. Please check your connection and try again, ';
            } else {
                reason = 'We could not reach the form service. Please check your connection and try again, ';
            }
            setStatus('error',
                `<strong>Sorry — your message could not be sent.</strong> ${reason}` +
                `or email us directly at <a href="mailto:${CONTACT_EMAIL}?subject=${subject}&body=${bodyText}">${CONTACT_EMAIL}</a>. ` +
                `Your details have been kept in the form.`);
            console.error('Contact form submission failed:', err);
        } finally {
            clearTimeout(timer);
            submitBtn.disabled = false;
            submitBtn.textContent = submitLabel;
        }
    });

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    }

    // ── FOOTER YEAR ──
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
