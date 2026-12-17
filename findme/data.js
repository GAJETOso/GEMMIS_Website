/*
 * THE SINGLE SOURCE OF TRUTH for GEMMIS contact details: phone, emails, opening hours, location,
 * and the contact card (cardBase), client portal (clientPortal) and staff login (staffPortal) links.
 *
 * It drives findme.gemmis.org (also served at gemmis.org/findme/) directly, and the main site
 * (index.html, privacy.html, terms.html) through the <!-- data:... --> markers in those pages.
 * After editing this file, run:   node sync-data.js
 * It rewrites every marked spot and rebuilds findme/p. A pull-request check fails if you forget.
 *
 * On the findme card, any field left empty ("") or list left empty ([]) is hidden.
 *
 * Phone numbers: international format, e.g. "+234 801 234 5678".
 *
 *   https://findme.gemmis.org/            opens on the company's full card; its QR code points to `qrTarget`
 *   https://findme.gemmis.org/<id>        opens on that person's full card; its QR code points to that link
 *                                         (old #<id> links still work and are tidied to /<id>)
 *
 * node sync-data.js also writes findme/p/<id>.html, the page behind each /<id> link
 * (with that person's link preview), so run it after adding, removing or renaming a person too.
 *
 * Every person also appears under "Our Team", in the order listed below.
 */
window.FINDME = {
    company: {
        name: 'GEMMIS LIMITED',
        shortName: 'GEMMIS Limited',
        tagline: 'Financial & Business Advisory',
        registration: 'RC 1923117',
        website: 'https://gemmis.org',
        // Address that personal card links are built on: <cardBase><id>.
        // Also the site's "Contact card" links and this card's own address.
        cardBase: 'https://findme.gemmis.org/',
        // Where the QR code on the company card points
        qrTarget: 'https://gemmis.org',
        // Client portal login link shown on the company card, each person's card and the site's
        // contact section and footers
        clientPortal: 'https://portal.gemmis.org',
        // Staff login link shown on the company card, each person's card and the site's footers
        staffPortal: 'https://internal.gemmis.org',
        // Each number offers Call, Text and WhatsApp unless you add  whatsapp: false  or  text: false
        phones: [
            { number: '+234 708 869 6380', label: 'Office' }
        ],
        // Labelled addresses; the first one is used for the Email button, the contact form and the
        // site's main email links. The main site refers to the others by the part before the @
        // (e.g. <!-- data:email-link advisory -->), so keep those names when editing.
        emails: [
            { label: 'General enquiries', address: 'info@gemmis.org' },
            { label: 'Advisory', address: 'advisory@gemmis.org' },
            { label: 'Partnerships', address: 'partnerships@gemmis.org' },
            { label: 'Careers', address: 'careers@gemmis.org' },
            { label: 'Media', address: 'media@gemmis.org' },
            { label: 'Support', address: 'support@gemmis.org' },
            { label: 'Invoices and payments', address: 'accounts@gemmis.org' }
        ],
        // Official profiles (full https:// links). Shown on the card and listed in the site's search-engine
        // data, which helps Google confirm the business. Add the LinkedIn company page once it exists.
        linkedin: '',
        x: '',
        instagram: '',
        // Confirmation emailed to everyone who sends the contact form.
        // {name}, {hours}, {hoursNote} and {email} are filled in from this file.
        autoReply: 'Thank you for contacting {name}. We have received your enquiry and one of our advisors will be in touch with you shortly. Our office hours are {hours}. {hoursNote} If your matter is urgent, please reply to this email or write to {email}. Kind regards, The {name} Team',
        services: [
            'Financial advisory & strategy',
            'Corporate finance',
            'Accounting & reporting',
            'Tax advisory & compliance',
            'Risk & governance',
            'Treasury management',
            'Investment advisory',
            'Digital finance',
            'Project finance',
            'SME & startup advisory'
        ]
    },

    location: {
        // Full street address. The map and directions buttons appear once this is filled in.
        address: '',
        // Optional: exact pin for the map (decimal degrees), e.g. 6.4281, 3.4219
        lat: '',
        lng: '',
        // Shown when no street address is set; city/country are also saved in contact cards
        region: 'Lagos, Nigeria',
        city: 'Lagos',
        country: 'Nigeria',
        countryCode: 'NG', // two-letter code, used in the site's search-engine data
        // Opening hours: days in full, times in 24-hour HH:MM, in the timezone below.
        // Shown as e.g. "Monday – Friday, 8:00 am – 4:00 pm WAT".
        hours: [
            { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '16:00' }
        ],
        timezone: { abbr: 'WAT', name: 'West Africa Time' },
        // Shown with the hours everywhere (site, contact card, form auto-reply). Leave '' to hide.
        hoursNote: 'On Nigerian public holidays, we may be closed or work adjusted hours.',
        notes: '' // e.g. 'Visitors by appointment. Parking available on site.'
    },

    // One entry per team member, in display order.
    // phones: each number offers Call, Text and WhatsApp unless you add  whatsapp: false  or  text: false.
    // emails: optional labelled addresses; the first one is used for the Email button.
    people: [
        {
            id: 'ayotunde-oso',
            name: 'Ayotunde Oso',
            title: 'Founder, GEMMIS Limited',
            motto: 'Transforming complexity into clarity.',
            phones: [
                { number: '+234 703 779 3182', label: 'Phone 1' },
                { number: '+234 708 869 6380', label: 'Phone 2' }
            ],
            emails: [
                { label: 'General enquiries', address: 'info@gemmis.org' },
                { label: 'Invoices and payments', address: 'accounts@gemmis.org' }
            ],
            linkedin: '',
            photo: ''
        }
    ]
};
