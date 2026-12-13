(() => {
    'use strict';
    const D = window.FINDME || {};
    const company = D.company || {};
    const loc = D.location || {};
    const people = (D.people || []).filter(p => p && p.name);

    // ── Icons (inline SVG, currentColor) ──
    const ICON = {
        phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
        email: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 6-10 7L2 6"/>',
        whatsapp: '<path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.4L3 21z"/><path d="M9 9.5c.3 1.6 2 3.6 3.6 4.4l1.1-1 1.8.8c-.2 1-1 1.6-2 1.6-2.8-.2-6-3.4-6.2-6.2 0-1 .6-1.8 1.6-2l.8 1.8-.7.6z"/>',
        web: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/>',
        pin: '<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
        nav: '<path d="m3 11 19-9-9 19-2-8-8-2z"/>',
        linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
        x: '<path d="M4 4l16 16M20 4 4 20"/>',
        instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>'
    };
    const svg = name => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON[name]}</svg>`;

    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const digits = s => String(s || '').replace(/[^\d+]/g, '');
    const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';

    function action(href, icon, label, external) {
        if (!href) return '';
        const ext = external ? ' target="_blank" rel="noopener"' : '';
        return `<a class="fm-action" href="${esc(href)}"${ext}>${svg(icon)}<span>${esc(label)}</span></a>`;
    }
    function contactActions(c, isCompany) {
        return [
            c.phone && action('tel:' + digits(c.phone), 'phone', 'Call'),
            c.email && action('mailto:' + c.email, 'email', 'Email'),
            c.whatsapp && action('https://wa.me/' + digits(c.whatsapp).replace('+', ''), 'whatsapp', 'WhatsApp', true),
            safeUrl(c.website) && action(c.website, 'web', 'Website', true),
            !isCompany && safeUrl(c.linkedin) && action(safeUrl(c.linkedin), 'linkedin', 'LinkedIn', true)
        ].filter(Boolean).join('');
    }

    // ── Company ──
    document.querySelectorAll('[data-field]').forEach(el => {
        const [obj, key] = el.dataset.field.split('.');
        const v = (D[obj] || {})[key];
        if (v) el.textContent = v;
    });
    document.getElementById('fm-company-actions').innerHTML = contactActions(company, true);
    document.getElementById('fm-company-socials').innerHTML = ['linkedin', 'x', 'instagram']
        .filter(k => safeUrl(company[k]))
        .map(k => `<a href="${esc(company[k])}" target="_blank" rel="noopener" aria-label="${company.name} on ${k === 'x' ? 'X' : k[0].toUpperCase() + k.slice(1)}">${svg(k)}</a>`)
        .join('');

    // ── Location ──
    const addrEl = document.getElementById('fm-address');
    if (loc.address) {
        addrEl.textContent = loc.address;
        const hasPin = loc.lat !== '' && loc.lng !== '' && loc.lat != null && loc.lng != null && !isNaN(+loc.lat) && !isNaN(+loc.lng);
        const q = hasPin ? `${+loc.lat},${+loc.lng}` : loc.address.replace(/\s*\n\s*/g, ', ');
        const map = document.getElementById('fm-map');
        map.innerHTML = `<iframe title="Map showing the GEMMIS office" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed"></iframe>`;
        map.hidden = false;
        const dir = document.getElementById('fm-directions');
        dir.innerHTML =
            action(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`, 'nav', 'Google Maps', true) +
            action(`https://maps.apple.com/?daddr=${encodeURIComponent(q)}`, 'pin', 'Apple Maps', true);
        dir.hidden = false;
    } else {
        addrEl.innerHTML = `<span class="fm-muted">${esc(loc.region || '')}</span>`;
    }
    if (Array.isArray(loc.hours) && loc.hours.length) {
        const dl = document.getElementById('fm-hours');
        dl.innerHTML = loc.hours.map(h => `<dt>${esc(h.days || '')}</dt><dd>${esc(h.time || '')}</dd>`).join('');
        dl.hidden = false;
    }
    if (loc.notes) {
        const n = document.getElementById('fm-notes');
        n.textContent = loc.notes;
        n.hidden = false;
    }

    // ── Team ──
    if (people.length) {
        const initials = n => n.split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
        document.getElementById('fm-people').innerHTML = people.map((p, i) => {
            const id = p.id || 'person-' + (i + 1);
            p.id = id;
            const avatar = p.photo
                ? `<img src="${esc(p.photo)}" alt="" loading="lazy">`
                : esc(initials(p.name));
            return `
            <article class="fm-card fm-person" id="${esc(id)}" aria-labelledby="${esc(id)}-name">
                <div class="fm-person-head">
                    <div class="fm-avatar" aria-hidden="true">${avatar}</div>
                    <div>
                        <h3 id="${esc(id)}-name">${esc(p.name)}</h3>
                        ${p.title ? `<p class="fm-role">${esc(p.title)}</p>` : ''}
                    </div>
                </div>
                <div class="fm-actions">${contactActions(p)}</div>
                <div class="fm-save-row">
                    <button type="button" class="btn-primary fm-save" data-vcard="${esc(id)}">Save contact</button>
                    <button type="button" class="btn-outline fm-share" data-share="${esc(id)}" aria-label="Share ${esc(p.name)}'s card">Share</button>
                </div>
            </article>`;
        }).join('');
        document.getElementById('team').hidden = false;
    }

    // Highlight a person when opened via findme.gemmis.org/#their-id
    function focusTarget() {
        document.querySelectorAll('.fm-person.is-target').forEach(el => el.classList.remove('is-target'));
        const id = decodeURIComponent(location.hash.slice(1));
        const el = id && document.getElementById(id);
        if (el && el.classList.contains('fm-person')) {
            el.classList.add('is-target');
            el.scrollIntoView({ block: 'start' });
        }
    }
    window.addEventListener('hashchange', focusTarget);
    focusTarget();

    // ── vCard ("Save contact") ──
    const vEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
    function vcardFor(key) {
        const isCompany = key === 'company';
        const p = isCompany ? company : people.find(x => x.id === key);
        if (!p) return null;
        const lines = ['BEGIN:VCARD', 'VERSION:3.0'];
        if (isCompany) {
            lines.push(`FN:${vEsc(p.name)}`, `ORG:${vEsc(p.name)}`, 'X-ABSHOWAS:COMPANY');
        } else {
            const parts = p.name.trim().split(/\s+/);
            const last = parts.length > 1 ? parts.pop() : '';
            lines.push(`N:${vEsc(last)};${vEsc(parts.join(' '))};;;`, `FN:${vEsc(p.name)}`, `ORG:${vEsc(company.name)}`);
            if (p.title) lines.push(`TITLE:${vEsc(p.title)}`);
        }
        if (p.phone) lines.push(`TEL;TYPE=${isCompany ? 'WORK' : 'CELL'},VOICE:${digits(p.phone)}`);
        if (p.email) lines.push(`EMAIL;TYPE=INTERNET,WORK:${p.email}`);
        if (safeUrl(company.website)) lines.push(`URL:${company.website}`);
        if (safeUrl(p.linkedin)) lines.push(`URL;TYPE=LinkedIn:${p.linkedin}`);
        if (loc.address) lines.push(`ADR;TYPE=WORK:;;${vEsc(loc.address.replace(/\n/g, ', '))};;;;`);
        const card = new URL(location.href);
        card.hash = isCompany ? '' : p.id;
        lines.push(`NOTE:${vEsc(company.tagline || '')}`, `SOURCE:${card.href}`, 'END:VCARD');
        return { text: lines.join('\r\n') + '\r\n', file: (isCompany ? 'GEMMIS-LIMITED' : p.name.replace(/[^\w]+/g, '-')) + '.vcf' };
    }

    document.addEventListener('click', async e => {
        const save = e.target.closest('[data-vcard]');
        if (save) {
            const v = vcardFor(save.dataset.vcard);
            if (!v) return;
            const blob = new Blob([v.text], { type: 'text/vcard;charset=utf-8' });
            const url = URL.createObjectURL(blob);
            const a = Object.assign(document.createElement('a'), { href: url, download: v.file });
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
            toast('Contact card downloaded — open it to add to your contacts');
            return;
        }
        const share = e.target.closest('[data-share]');
        if (share) {
            const id = share.dataset.share;
            const url = new URL(location.href);
            url.hash = id;
            const person = people.find(p => p.id === id);
            const title = person ? `${person.name} — ${company.name}` : company.name;
            if (navigator.share) {
                try { await navigator.share({ title, url: url.href }); } catch (_) { /* cancelled */ }
            } else if (navigator.clipboard) {
                await navigator.clipboard.writeText(url.href);
                toast('Link copied');
            } else {
                prompt('Copy this link:', url.href);
            }
        }
    });

    const toastEl = document.getElementById('fm-toast');
    let toastTimer;
    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }
})();
