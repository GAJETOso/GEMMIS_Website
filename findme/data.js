/*
 * Contact details shown on findme.gemmis.org (also served at gemmis.org/findme/).
 * Edit this file to update the page. Any field left empty ("") or list left empty ([]) is hidden.
 *
 * Phone numbers: international format, e.g. "+234 801 234 5678".
 * Each person gets a card under "Our Team", a "Save contact" button and a link:
 *   https://findme.gemmis.org/#<id>
 * The person named in `featured` is also shown as the large card the page opens on.
 */
window.FINDME = {
    // id of the person whose full card the page opens on ('' = open on the company card)
    featured: 'ayotunde-oso',

    company: {
        name: 'GEMMIS LIMITED',
        shortName: 'GEMMIS Limited',
        tagline: 'Financial & Business Advisory',
        registration: 'RC 1923117',
        email: 'info@gemmis.org',
        phone: '+234 708 869 6380',
        whatsapp: '',
        website: 'https://gemmis.org',
        // Extra labelled addresses shown in the Contact list
        emails: [
            { label: 'General enquiries', address: 'info@gemmis.org' },
            { label: 'Invoices and payments', address: 'accounts@gemmis.org' }
        ],
        linkedin: '',
        x: '',
        instagram: '',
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
        hours: [
            { days: 'Opening hours', time: '8:00 am – 4:00 pm' }
        ],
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
