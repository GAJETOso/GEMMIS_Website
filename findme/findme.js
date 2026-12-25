(() => {
    'use strict';
    const D = window.FINDME || {};
    const company = D.company || {};
    const loc = D.location || {};

    // ── Helpers ──
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const digits = s => String(s || '').replace(/[^\d+]/g, '');
    const waDigits = s => digits(s).replace(/^\+/, '');
    const safeUrl = u => /^https?:\/\//i.test(u || '') ? u : '';
    const bareUrl = u => String(u || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
    const $ = id => document.getElementById(id);

    // Accept both the list form (phones/emails) and single fields (phone/email/whatsapp)
    function normalize(p) {
        const phones = (Array.isArray(p.phones) && p.phones.length ? p.phones : (p.phone ? [{ number: p.phone }] : []))
            .map(x => typeof x === 'string' ? { number: x } : x)
            .filter(x => x && x.number)
            .map(x => ({ label: '', text: true, whatsapp: !p.whatsapp && Array.isArray(p.phones), ...x }));
        const emails = (Array.isArray(p.emails) && p.emails.length ? p.emails : (p.email ? [{ address: p.email }] : []))
            .map(x => typeof x === 'string' ? { address: x } : x)
            .filter(x => x && x.address);
        return { ...p, phones, emails, whatsappNumber: p.whatsapp || (phones.find(x => x.whatsapp) || {}).number || '' };
    }
    const people = (D.people || []).filter(p => p && p.name).map((p, i) => normalize({ id: 'person-' + (i + 1), ...p }));
    const co = normalize(company);

    // ── Card links: findme.gemmis.org/<id> (the share/QR address) ──
    const CARD_BASE = (safeUrl(company.cardBase) || 'https://findme.gemmis.org/').replace(/\/?$/, '/');
    const onCardHost = location.hostname === new URL(CARD_BASE).hostname;
    const pagePerson = document.body.dataset.person || '';   // set on the generated findme/p/<id>.html pages
    const cardUrl = id => CARD_BASE + (id ? encodeURIComponent(id) : '');
    // In-page links: real paths on findme.gemmis.org; #id elsewhere (gemmis.org/findme/, local preview)
    const personHref = id => onCardHost ? '/' + encodeURIComponent(id) : '#' + encodeURIComponent(id);
    const companyHref = onCardHost ? '/' : (pagePerson ? '../' : '#');

    // ── Icons (inline SVG, currentColor) ──
    const ICON = {
        phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
        sms: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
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

    function action(href, icon, label, external) {
        if (!href) return '';
        const ext = external ? ' target="_blank" rel="noopener"' : '';
        return `<a class="fm-action" href="${esc(href)}"${ext}>${svg(icon)}<span>${esc(label)}</span></a>`;
    }
    // Primary buttons: Call · WhatsApp · Text · Email · Website · LinkedIn
    function contactActions(p, { website = false, linkedin = true } = {}) {
        const first = p.phones[0];
        const texter = p.phones.find(x => x.text);
        return [
            first && action('tel:' + digits(first.number), 'phone', 'Call'),
            p.whatsappNumber && action('https://wa.me/' + waDigits(p.whatsappNumber), 'whatsapp', 'WhatsApp', true),
            texter && action('sms:' + digits(texter.number), 'sms', 'Text'),
            p.emails[0] && action('mailto:' + p.emails[0].address, 'email', 'Email'),
            website && safeUrl(company.website) && action(company.website, 'web', 'Website', true),
            linkedin && safeUrl(p.linkedin) && action(p.linkedin, 'linkedin', 'LinkedIn', true)
        ].filter(Boolean).join('');
    }
    const initials = n => String(n).split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join('');
    const avatar = p => p.photo ? `<img src="${esc(p.photo)}" alt="" loading="lazy">` : esc(initials(p.name));
    const saveRow = (key, name) => `
        <div class="fm-save-row">
            <button type="button" class="btn-primary fm-save" data-vcard="${esc(key)}">Save contact</button>
            <button type="button" class="btn-outline fm-share" data-share="${esc(key === 'company' ? '' : key)}"${name ? ` aria-label="Share ${esc(name)}'s card"` : ''}>Share</button>
        </div>`;
    const officeText = () => loc.address ? loc.address.replace(/\s*\n\s*/g, ', ') : (loc.region || '');

    // ── Full card (company, or a person when the link is #their-id) ──
    function fullCard(p, isCompany) {
        const phoneRows = p.phones.map((ph, i) => {
            const ways = ['call', ph.text && 'text', ph.whatsapp && 'WhatsApp'].filter(Boolean).join(', ');
            const label = ph.label || (p.phones.length > 1 ? `Phone ${i + 1}` : 'Phone');
            const links = [
                `<a href="tel:${esc(digits(ph.number))}">Call</a>`,
                ph.text && `<a href="sms:${esc(digits(ph.number))}">Text</a>`,
                ph.whatsapp && `<a href="https://wa.me/${esc(waDigits(ph.number))}" target="_blank" rel="noopener">WhatsApp</a>`
            ].filter(Boolean).join('');
            return `<div class="fm-row"><dt>${esc(label)} <span class="fm-ways">· ${esc(ways)}</span></dt>
                <dd><a class="fm-value" href="tel:${esc(digits(ph.number))}">${esc(ph.number)}</a><span class="fm-mini">${links}</span></dd></div>`;
        }).join('');
        const row = (label, value, href, ext) => value
            ? `<div class="fm-row"><dt>${esc(label)}</dt><dd>${href ? `<a class="fm-value" href="${esc(href)}"${ext ? ' target="_blank" rel="noopener"' : ''}>${esc(value)}</a>` : `<span class="fm-value">${esc(value)}</span>`}</dd></div>` : '';
        const emailRows = p.emails.map(e => row(e.label || 'Email', e.address, 'mailto:' + e.address)).join('');
        const webRow = safeUrl(company.website) ? row('Website', bareUrl(company.website), company.website, true) : '';
        const officeRow = row('Office', officeText(), '#location');
        const regRow = isCompany ? row('Company registration', company.registration) : '';
        const id = isCompany ? 'company' : p.id;

        return `
        <section class="fm-card fm-featured" id="card-${esc(id)}" aria-labelledby="fm-hero-name">
            ${isCompany
                ? `<img class="fm-logo" src="/findme/logo-mark.webp" alt="" width="84" height="84">
                   <h1 id="fm-hero-name" class="fm-name">${esc(company.name || 'GEMMIS LIMITED')}</h1>
                   ${company.tagline ? `<p class="fm-tagline">${esc(company.tagline)}</p>` : ''}`
                : `<p class="fm-brand">${esc(company.name || '')}</p>
                   <div class="fm-avatar fm-avatar-lg" aria-hidden="true">${avatar(p)}</div>
                   <h1 id="fm-hero-name" class="fm-person-name">${esc(p.name)}</h1>
                   ${p.title ? `<p class="fm-role">${esc(p.title)}</p>` : ''}
                   ${p.motto ? `<p class="fm-motto">${esc(p.motto)}</p>` : ''}`}
            <div class="fm-actions">${contactActions(p, { website: true, linkedin: !isCompany })}</div>
            <h2 class="fm-subtitle">Contact</h2>
            <dl class="fm-contact-list">${phoneRows}${emailRows}${webRow}${officeRow}${regRow}</dl>
            ${saveRow(id, isCompany ? '' : p.name)}
            ${portalLink(company.clientPortal, 'Clients', 'Log in to the client portal')}
            ${portalLink(company.staffPortal, 'GEMMIS staff', 'Log in to find other staff details')}
            ${isCompany ? '' : `<p class="fm-back"><a href="${esc(companyHref)}">← ${esc(company.shortName || company.name)} company card</a></p>`}
        </section>`;
    }

    // Login link box (client portal, staff portal)
    function portalLink(url, label, text) {
        if (!safeUrl(url)) return '';
        return `
            <a class="fm-staff" href="${esc(url)}" rel="noopener">
                <span class="fm-staff-label">${esc(label)}</span>
                <span class="fm-staff-text">${esc(text)}</span>
                <span class="fm-staff-host">${esc(bareUrl(url))} →</span>
            </a>`;
    }

    // Company socials (shown under the hero card)
    const socials = ['linkedin', 'x', 'instagram'].filter(k => safeUrl(company[k]));
    if (socials.length) {
        $('fm-socials').innerHTML = socials.map(k =>
            `<a href="${esc(company[k])}" target="_blank" rel="noopener" aria-label="${esc(company.name)} on ${k === 'x' ? 'X' : k[0].toUpperCase() + k.slice(1)}">${svg(k)}</a>`).join('');
        $('fm-socials').hidden = false;
    }

    // ── What we do ──
    if (Array.isArray(company.services) && company.services.length) {
        $('fm-services-list').innerHTML = company.services.map(s => `<li>${esc(s)}</li>`).join('');
        $('fm-services').hidden = false;
    }

    // ── Location ──
    const addrEl = $('fm-address');
    if (loc.address) {
        addrEl.textContent = loc.address;
        const hasPin = loc.lat !== '' && loc.lng !== '' && loc.lat != null && loc.lng != null && !isNaN(+loc.lat) && !isNaN(+loc.lng);
        const q = hasPin ? `${+loc.lat},${+loc.lng}` : officeText();
        $('fm-map').innerHTML = `<iframe title="Map showing the GEMMIS office" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed"></iframe>`;
        $('fm-map').hidden = false;
        $('fm-directions').innerHTML =
            action(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`, 'nav', 'Google Maps', true) +
            action(`https://maps.apple.com/?daddr=${encodeURIComponent(q)}`, 'pin', 'Apple Maps', true);
        $('fm-directions').hidden = false;
    } else {
        addrEl.textContent = loc.region || '';
    }
    if (Array.isArray(loc.hours) && loc.hours.length) {
        $('fm-hours').innerHTML = loc.hours.map(h => {
            const t = window.FINDME_FORMAT.hoursParts(h, loc.timezone);
            return `<dt>${esc(t.days)}</dt><dd>${esc(t.time)}</dd>`;
        }).join('');
        $('fm-hours').hidden = false;
    }
    const notes = [loc.hoursNote, loc.notes].filter(Boolean).join(' ');
    if (notes) {
        $('fm-notes').textContent = notes;
        $('fm-notes').hidden = false;
    }

    // ── Team ──
    if (people.length) {
        $('fm-people').innerHTML = people.map(p => `
            <article class="fm-card fm-person" id="team-${esc(p.id)}" aria-labelledby="team-${esc(p.id)}-name">
                <div class="fm-person-head">
                    <div class="fm-avatar" aria-hidden="true">${avatar(p)}</div>
                    <div>
                        <h3 id="team-${esc(p.id)}-name"><a href="${esc(personHref(p.id))}">${esc(p.name)}</a></h3>
                        ${p.title ? `<p class="fm-role">${esc(p.title)}</p>` : ''}
                    </div>
                </div>
                <div class="fm-actions">${contactActions(p)}</div>
                ${saveRow(p.id, p.name)}
                <p class="fm-full-link"><a href="${esc(personHref(p.id))}">View full card →</a></p>
            </article>`).join('');
        $('team').hidden = false;
    }

    // ── Which card is showing: /<id> or #<id> → that person, otherwise the company ──
    let current = { person: null, qr: '' };

    // QR with the GEMMIS mark in the middle. Level H (30% error correction) keeps it scannable;
    // the mark covers about 5% of the code.
    const QR_LOGO = '/findme/logo-mark.webp';
    function qrSvg(url) {
        const qr = window.qrcode(0, 'H');
        qr.addData(url);
        qr.make();
        const n = qr.getModuleCount(), m = 4; // 4-module quiet zone
        let k = Math.round(n * 0.22);
        if ((n - k) % 2) k++;                 // keep the mark centred on the module grid
        const lo = (n - k) / 2 - 1, hi = lo + k + 1; // cleared area: mark + 1-module margin
        let path = '';
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
            if (r >= lo && r <= hi && c >= lo && c <= hi) continue;
            if (qr.isDark(r, c)) path += `M${c + m} ${r + m}h1v1h-1z`;
        }
        const x = lo + 1 + m;
        return `<svg viewBox="0 0 ${n + 2 * m} ${n + 2 * m}" role="img" aria-label="QR code linking to ${esc(url)}" shape-rendering="crispEdges">
            <rect width="100%" height="100%" fill="#F5F0E8"/><path d="${path}" fill="#07090F"/>
            <image href="${QR_LOGO}" x="${x}" y="${x}" width="${k}" height="${k}" clip-path="inset(0 round ${k * 0.18}px)" preserveAspectRatio="xMidYMid slice"/></svg>`;
    }
    // codes: [{ label, url }] — one on the company card; the person's card + gemmis.org on a person's card
    function renderQrs(codes) {
        if (typeof window.qrcode !== 'function') return;
        const list = codes.filter(c => c.url);
        $('fm-qrs').classList.toggle('fm-qrs-two', list.length > 1);
        $('fm-qrs').innerHTML = list.map(c => `
            <figure class="fm-qr-item">
                ${list.length > 1 ? `<figcaption class="fm-qr-label">${esc(c.label)}</figcaption>` : ''}
                <div class="fm-qr">${qrSvg(c.url)}</div>
                <p class="fm-qr-url">${esc(bareUrl(c.url))}</p>
            </figure>`).join('');
    }

    const companyQr = safeUrl(company.qrTarget) || safeUrl(company.website) || cardUrl('');
    function render() {
        const hashId = decodeURIComponent(location.hash.slice(1));
        const hashPerson = people.find(p => p.id === hashId);
        const pathId = onCardHost ? decodeURIComponent(location.pathname.replace(/^\/|\/$/g, '')) : '';
        const person = hashPerson || people.find(p => p.id === (pagePerson || pathId)) || null;
        // Old #id links on findme.gemmis.org: tidy the address to /<id> (no reload)
        if (hashPerson && onCardHost) history.replaceState(null, '', '/' + encodeURIComponent(hashPerson.id));
        current = {
            person,
            qr: person ? cardUrl(person.id) : companyQr
        };
        $('fm-hero').innerHTML = person ? fullCard(person, false) : fullCard(co, true);
        document.title = person
            ? `${person.name} — ${company.name || 'GEMMIS LIMITED'}`
            : `${company.name || 'GEMMIS LIMITED'} — Contact & Directions`;
        renderQrs(person
            ? [{ label: 'This card', url: current.qr }, { label: 'Our website', url: companyQr }]
            : [{ label: company.name, url: companyQr }]);
        if (person) window.scrollTo({ top: 0, behavior: 'instant' });
    }
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.addEventListener('hashchange', render);
    render();

    function detailsText() {
        const p = current.person || co;
        const lines = current.person ? [p.name, p.title || ''] : [company.name || '', company.tagline || ''];
        p.phones.forEach(ph => lines.push(`${ph.label || 'Phone'}: ${ph.number}`));
        p.emails.forEach(e => lines.push(`${e.label || 'Email'}: ${e.address}`));
        if (company.website) lines.push(`Website: ${bareUrl(company.website)}`);
        if (officeText()) lines.push(`Office: ${officeText()}`);
        if (!current.person && company.registration) lines.push(company.registration);
        if (current.person) lines.push(`Card: ${current.qr}`);
        return lines.filter(Boolean).join('\n');
    }

    // ── Footer ──
    $('fm-legal').textContent = [company.shortName || company.name, company.registration, loc.region].filter(Boolean).join(' · ');

    // ── vCard ("Save contact") ──
    const vEsc = s => String(s || '').replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1');
    function vcardFor(key) {
        const isCompany = key === 'company';
        const p = isCompany ? co : people.find(x => x.id === key);
        if (!p) return null;
        const lines = ['BEGIN:VCARD', 'VERSION:3.0'];
        if (isCompany) {
            lines.push(`FN:${vEsc(company.name)}`, `ORG:${vEsc(company.name)}`, 'X-ABSHOWAS:COMPANY');
        } else {
            const parts = p.name.trim().split(/\s+/);
            const last = parts.length > 1 ? parts.pop() : '';
            lines.push(`N:${vEsc(last)};${vEsc(parts.join(' '))};;;`, `FN:${vEsc(p.name)}`, `ORG:${vEsc(company.name)}`);
            if (p.title) lines.push(`TITLE:${vEsc(p.title)}`);
        }
        p.phones.forEach((ph, i) => lines.push(`TEL;TYPE=${isCompany ? 'WORK' : 'CELL'},VOICE${i === 0 ? ',PREF' : ''}:${digits(ph.number)}`));
        p.emails.forEach((e, i) => lines.push(`EMAIL;TYPE=INTERNET,WORK${i === 0 ? ',PREF' : ''}:${e.address}`));
        if (safeUrl(company.website)) lines.push(`URL:${company.website}`);
        if (safeUrl(p.linkedin)) lines.push(`URL;TYPE=LinkedIn:${p.linkedin}`);
        if (loc.address) lines.push(`ADR;TYPE=WORK:;;${vEsc(loc.address.replace(/\s*\n\s*/g, ', '))};;;;`);
        else if (loc.city || loc.country) lines.push(`ADR;TYPE=WORK:;;;${vEsc(loc.city)};;;${vEsc(loc.country)}`);
        const notes = [p.motto, ...p.emails.filter(e => e.label).map(e => `${e.label}: ${e.address}`)].filter(Boolean).join('\n');
        if (notes) lines.push(`NOTE:${vEsc(notes)}`);
        lines.push(`SOURCE:${cardUrl(isCompany ? '' : p.id)}`, 'END:VCARD');
        return { text: lines.join('\r\n') + '\r\n', file: (isCompany ? 'GEMMIS-LIMITED' : p.name.replace(/[^\w]+/g, '-')) + '.vcf' };
    }

    async function copy(text, done) {
        try {
            await navigator.clipboard.writeText(text);
            toast(done);
        } catch (_) {
            prompt('Copy this:', text);
        }
    }

    document.addEventListener('click', async e => {
        const save = e.target.closest('[data-vcard]');
        if (save) {
            const v = vcardFor(save.dataset.vcard);
            if (!v) return;
            const url = URL.createObjectURL(new Blob([v.text], { type: 'text/vcard;charset=utf-8' }));
            const a = Object.assign(document.createElement('a'), { href: url, download: v.file });
            document.body.appendChild(a);
            a.click();
            a.remove();
            setTimeout(() => URL.revokeObjectURL(url), 4000);
            toast('Contact card downloaded — open it to add to your contacts');
            return;
        }
        // In-page jump to "Find Us" without changing the #card in the address
        const jump = e.target.closest('a[href="#location"]');
        if (jump) {
            e.preventDefault();
            $('location').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
            return;
        }
        if (e.target.closest('#fm-copy')) {
            copy(detailsText(), 'Details copied');
            return;
        }
        const share = e.target.closest('[data-share]');
        if (share) {
            const id = share.dataset.share;
            const url = id ? cardUrl(id) : current.qr;
            const person = people.find(p => p.id === id);
            const title = person ? `${person.name} — ${company.name}` : company.name;
            if (navigator.share) {
                try { await navigator.share({ title, url }); } catch (_) { /* cancelled */ }
            } else {
                copy(url, 'Link copied');
            }
        }
    });

    const toastEl = $('fm-toast');
    let toastTimer;
    function toast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }
})();
