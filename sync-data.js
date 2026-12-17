#!/usr/bin/env node
/*
 * Keeps the site's contact details in step with findme/data.js, the single source of truth.
 *
 * In index.html, privacy.html, terms.html and findme/index.html, each spot that shows a contact
 * detail is wrapped in a marker:
 *
 *     <!-- data:phone-link --><a href="tel:+2347088696380">+234 708 869 6380</a><!-- /data -->
 *
 * This script rewrites whatever sits between the markers from data.js, then runs findme/build.js
 * so the personal card pages (findme/p) pick up any change to findme/index.html.
 *
 *   node sync-data.js           update the pages
 *   node sync-data.js --check   exit 1 if any page is out of date (used by the pull-request check)
 *
 * Markers (an optional word after the name picks an email by the part before its @):
 *   email-link [name]         <a href="mailto:…">…</a>            (default: the first email)
 *   email-label-link name     <a href="mailto:…">Careers</a>      (text is the email's label)
 *   email-list                the labelled list of every email
 *   phone-link                <a href="tel:…">…</a> for the first phone
 *   hours                     Monday – Friday, 8:00 am – 4:00 pm WAT
 *   hours-words               Monday to Friday, 8:00 am to 4:00 pm WAT (West Africa Time)
 *   hours-note                the note shown with the hours (public holidays), from location.hoursNote
 *   region / city             Lagos, Nigeria / Lagos
 *   card-link                 <a href="https://findme.gemmis.org">findme.gemmis.org</a>
 *   client-link               <a href="https://portal.gemmis.org">portal.gemmis.org</a>
 *   url name                  rewrites only the address in the wrapped tag's href= or content=, keeping
 *                             its text and other attributes. name: card (https://findme.gemmis.org),
 *                             card-home (the same with a trailing /), client (the client portal),
 *                             staff (the staff login)
 *   form-open                 the contact form's opening <form> tag (posts to the first email)
 *   autoresponse              the form's hidden auto-reply field, from company.autoReply
 *                             ({name}, {hours}, {hoursNote} and {email} are filled in)
 *   jsonld                    the search-engine data block; only its contact fields are rewritten
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');
const fmt = require('./findme/format.js');

const root = __dirname;
const FILES = ['index.html', 'privacy.html', 'terms.html', 'findme/index.html'];
const check = process.argv.includes('--check');

const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, 'findme/data.js'), 'utf8'), sandbox);
const D = sandbox.window.FINDME || {};
const company = D.company || {};
const loc = D.location || {};
const emails = company.emails || [];
const phones = company.phones || [];

const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fail = msg => { console.error('sync-data: ' + msg); process.exit(1); };

function email(name) {
    if (!emails.length) fail('findme/data.js: company.emails is empty');
    if (!name) return emails[0];
    return emails.find(e => e.address.split('@')[0] === name) || fail(`findme/data.js: no company email starting "${name}@"`);
}
const mailto = e => `<a href="mailto:${esc(e.address)}">${esc(e.address)}</a>`;
const phone = () => phones[0] || fail('findme/data.js: company.phones is empty');
const tel = n => n.replace(/[^+\d]/g, '');
const cardHome = (company.cardBase || fail('findme/data.js: company.cardBase is empty')).replace(/\/?$/, '/');
const URLS = {
    card: cardHome.replace(/\/$/, ''),
    'card-home': cardHome,
    client: company.clientPortal || fail('findme/data.js: company.clientPortal is empty'),
    staff: company.staffPortal || fail('findme/data.js: company.staffPortal is empty')
};
const hoursText = style => fmt.hoursLine(loc, style) || fail('findme/data.js: location.hours is empty');

const render = {
    'email-link': name => mailto(email(name)),
    'email-label-link': name => `<a href="mailto:${esc(email(name).address)}">${esc(email(name).label)}</a>`,
    'email-list': () => '<ul class="cd-emails">' + emails.map(e =>
        `<li><span class="cd-email-label">${esc(e.label)}</span>${mailto(e)}</li>`).join('') + '</ul>',
    'phone-link': () => `<a href="tel:${esc(tel(phone().number))}">${esc(phone().number)}</a>`,
    'hours': () => esc(hoursText('dash')),
    'hours-words': () => esc(hoursText('words') + (loc.timezone && loc.timezone.name ? ` (${loc.timezone.name})` : '')),
    'hours-note': () => esc(loc.hoursNote || ''),
    'region': () => esc(loc.region || ''),
    'card-link': () => `<a href="${esc(URLS.card)}">${esc(URLS.card.replace(/^https?:\/\//, ''))}</a>`,
    'url': (name, current) => {
        if (!URLS[name]) fail(`unknown url "${name}" (use: ${Object.keys(URLS).join(', ')})`);
        if (!/\b(href|content)="[^"]*"/.test(current)) fail(`the "url ${name}" marker must wrap a tag with href="..." or content="..."`);
        return current.replace(/\b(href|content)="[^"]*"/, (m, attr) => `${attr}="${esc(URLS[name])}"`);
    },
    'client-link': () => `<a href="${esc(URLS.client)}">${esc(URLS.client.replace(/^https?:\/\//, ''))}</a>`,
    'city': () => esc(loc.city || ''),
    'form-open': () => `<form id="mainForm" action="https://formsubmit.co/${esc(email().address)}" method="POST" novalidate>`,
    'autoresponse': () => {
        const text = (company.autoReply || fail('findme/data.js: company.autoReply is empty'))
            .replace(/\{name\}/g, company.name || '')
            .replace(/\{hours\}/g, hoursText('words'))
            .replace(/\{hoursNote\}/g, loc.hoursNote || '')
            .replace(/ {2,}/g, ' ')
            .replace(/\{email\}/g, email().address);
        return `<input type="hidden" name="_autoresponse" value="${esc(text)}">`;
    },
    'jsonld': (_, current, indent) => {
        const m = /^\s*<script type="application\/ld\+json">([\s\S]*)<\/script>\s*$/.exec(current) ||
            fail('the jsonld marker must wrap a <script type="application/ld+json"> block');
        const ld = JSON.parse(m[1]);
        ld.email = email().address;
        ld.telephone = phone().number;
        ld.contactPoint = emails.map(e => ({ '@type': 'ContactPoint', contactType: e.label.toLowerCase(), email: e.address }));
        ld.openingHoursSpecification = (loc.hours || []).map(h => ({
            '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes
        }));
        ld.address = { '@type': 'PostalAddress', addressLocality: loc.city, addressCountry: loc.countryCode };
        // Company registration (CAC RC number) and official profiles help search engines confirm the business
        const rc = /^RC\s*(\d+)$/i.exec(company.registration || '');
        if (rc) ld.identifier = { '@type': 'PropertyValue', propertyID: 'CAC RC Number', value: rc[1] };
        else delete ld.identifier;
        const profiles = [company.linkedin, company.x, company.instagram].filter(u => /^https:\/\//.test(u || ''));
        if (profiles.length) ld.sameAs = profiles; else delete ld.sameAs;
        const body = pretty(ld).split('\n').map(l => indent + l).join('\n');
        return `\n${indent}<script type="application/ld+json">\n${body}\n${indent}</script>\n${indent}`;
    }
};

// JSON with 4-space indents, keeping short objects and lists on one line: { "a": 1, "b": [2, 3] }
function pretty(v, pad = '') {
    const flat = JSON.stringify(v, null, 1).replace(/\n\s*/g, ' ').replace(/([[{]) /g, '$1').replace(/ ([\]}])/g, '$1')
        .replace(/^\{/, '{ ').replace(/\}$/, ' }').replace(/([^ ])\{"/g, '$1{ "').replace(/"\}/g, '" }');
    if (v === null || typeof v !== 'object' || (pad && pad.length + flat.length <= 110 && !/[[{].*[[{].*[[{]/.test(flat))) return flat;
    const inner = pad + '    ';
    const items = Array.isArray(v) ? v.map(x => inner + pretty(x, inner))
        : Object.keys(v).map(k => inner + JSON.stringify(k) + ': ' + pretty(v[k], inner));
    return (Array.isArray(v) ? '[' : '{') + '\n' + items.join(',\n') + '\n' + pad + (Array.isArray(v) ? ']' : '}');
}

const MARKER = /<!-- data:([\w-]+)(?: ([\w-]+))? -->([\s\S]*?)<!-- \/data -->/g;
const stale = [];
for (const file of FILES) {
    const full = path.join(root, file);
    const before = fs.readFileSync(full, 'utf8');
    let count = 0;
    const after = before.replace(MARKER, (all, key, arg, current, offset) => {
        if (!render[key]) fail(`${file}: unknown marker "data:${key}"`);
        count++;
        const indent = (/[ \t]*$/.exec(before.slice(0, offset)) || [''])[0];
        return `<!-- data:${key}${arg ? ' ' + arg : ''} -->${render[key](arg, current, indent)}<!-- /data -->`;
    });
    if (!count) fail(`${file}: no <!-- data:... --> markers found`);
    if (after !== before) {
        stale.push(file);
        if (!check) fs.writeFileSync(full, after);
    }
}

if (check && stale.length) {
    console.error(`Out of date with findme/data.js: ${stale.join(', ')}. Run: node sync-data.js`);
    process.exit(1);
}
console.log(check ? 'Pages match findme/data.js' : `Synced from findme/data.js: ${stale.length ? 'updated ' + stale.join(', ') : 'nothing to change'}`);

// The personal card pages are copies of findme/index.html, so rebuild (or check) them too
execFileSync(process.execPath, [path.join(root, 'findme/build.js'), ...(check ? ['--check'] : [])], { stdio: 'inherit' });
