/*
 * Contact details shown on findme.gemmis.org (also served at gemmis.org/findme/).
 * Edit this file to update the page. Any field left empty ("") is hidden.
 *
 * Phone and WhatsApp numbers: international format, e.g. "+234 801 234 5678".
 * Each person gets their own card, "Save contact" button and link:
 *   https://findme.gemmis.org/#<id>
 */
window.FINDME = {
    company: {
        name: 'GEMMIS LIMITED',
        tagline: 'Financial & Business Advisory',
        email: 'info@gemmis.org',
        phone: '+234 708 869 6380',
        whatsapp: '',
        website: 'https://gemmis.org',
        linkedin: '',
        x: '',
        instagram: ''
    },

    location: {
        // Full street address. The map and directions buttons appear once this is filled in.
        address: '',
        // Optional: exact pin for the map (decimal degrees), e.g. 6.4281, 3.4219
        lat: '',
        lng: '',
        // Shown under the address when no street address is set yet
        region: 'Lagos, Nigeria',
        hours: [
            { days: 'Opening hours', time: '8:00 am – 4:00 pm' }
        ],
        notes: '' // e.g. 'Visitors by appointment. Parking available on site.'
    },

    // One entry per team member. Add as many as needed; the Team section is hidden while empty.
    // {
    //     id: 'ada-obi',                 // used in the link: findme.gemmis.org/#ada-obi
    //     name: 'Ada Obi',
    //     title: 'Managing Partner',
    //     email: 'ada@gemmis.org',
    //     phone: '+234 ...',
    //     whatsapp: '+234 ...',
    //     linkedin: 'https://www.linkedin.com/in/...',
    //     photo: ''                       // optional: e.g. '/assets/img/team/ada.jpg'
    // }
    people: []
};
