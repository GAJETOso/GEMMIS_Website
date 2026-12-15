/*
 * Turns the opening hours in data.js into text. Shared by findme.js (in the browser)
 * and sync-data.js (which writes the same text into the main site), so both always agree.
 */
(function (root) {
    'use strict';
    const WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

    // '08:00' -> '8:00 am', '16:30' -> '4:30 pm', '12:00' -> '12:00 pm'
    function time12(hhmm) {
        const m = /^(\d{1,2}):(\d{2})$/.exec(String(hhmm || '').trim());
        if (!m) return String(hhmm || '');
        const h = +m[1];
        return `${h % 12 || 12}:${m[2]} ${h < 12 ? 'am' : 'pm'}`;
    }

    // ['Monday', ..., 'Friday'] -> 'Monday – Friday' (or 'Monday to Friday'); non-consecutive days are listed
    function dayRange(days, sep) {
        if (!Array.isArray(days)) return String(days || '');
        const idx = days.map(d => WEEK.indexOf(d));
        const consecutive = idx.every(i => i >= 0) && idx.every((d, i) => i === 0 || d === idx[i - 1] + 1);
        if (days.length > 2 && consecutive) return days[0] + sep + days[days.length - 1];
        return days.join(', ');
    }

    // One entry of location.hours as { days, time } text. style: 'dash' (default) or 'words'
    function hoursParts(h, tz, style) {
        if (typeof h.days === 'string' && h.time) return { days: h.days, time: h.time }; // older free-text form
        const sep = style === 'words' ? ' to ' : ' – ';
        const abbr = tz && tz.abbr ? ' ' + tz.abbr : '';
        return { days: dayRange(h.days, sep), time: time12(h.opens) + sep + time12(h.closes) + abbr };
    }

    // All entries on one line: 'Monday – Friday, 8:00 am – 4:00 pm WAT'
    function hoursLine(loc, style) {
        return (loc.hours || []).map(h => {
            const p = hoursParts(h, loc.timezone, style);
            return p.days + ', ' + p.time;
        }).join('; ');
    }

    const api = { time12, dayRange, hoursParts, hoursLine };
    if (typeof module === 'object' && module.exports) module.exports = api;
    else root.FINDME_FORMAT = api;
})(typeof window !== 'undefined' ? window : this);
