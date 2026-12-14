/*
 * Light / dark mode switch for gemmis.org and findme.gemmis.org.
 * Default: follow the device setting. Clicking a .theme-toggle button picks the other mode
 * and remembers it (a cookie shared by gemmis.org and its subdomains, for one year).
 * The saved choice is applied before the page paints by a one-line script in each page's <head>.
 */
(() => {
    'use strict';
    const root = document.documentElement;
    const mq = window.matchMedia('(prefers-color-scheme: light)');
    const SUN = '<svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="4.2"/><path d="M12 2v2.2M12 19.8V22M4.9 4.9l1.6 1.6M17.5 17.5l1.6 1.6M2 12h2.2M19.8 12H22M4.9 19.1l1.6-1.6M17.5 6.5l1.6-1.6"/></svg>';
    const MOON = '<svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z"/></svg>';

    const effective = () => root.dataset.theme || (mq.matches ? 'light' : 'dark');

    function save(mode) {
        let c = `theme=${mode}; path=/; max-age=31536000; SameSite=Lax`;
        if (/(^|\.)gemmis\.org$/.test(location.hostname)) c += '; domain=gemmis.org';
        if (location.protocol === 'https:') c += '; Secure';
        document.cookie = c;
    }

    function sync() {
        const mode = effective();
        document.querySelectorAll('.theme-toggle').forEach(b => {
            if (!b.querySelector('svg')) b.innerHTML = SUN + MOON;
            const next = mode === 'light' ? 'dark' : 'light';
            b.dataset.mode = mode;
            b.setAttribute('aria-label', `Switch to ${next} mode`);
            b.title = `Switch to ${next} mode`;
        });
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = mode === 'light' ? '#F7F3EA' : '#07090F';
    }

    document.addEventListener('click', e => {
        if (!e.target.closest('.theme-toggle')) return;
        const mode = effective() === 'light' ? 'dark' : 'light';
        root.dataset.theme = mode;
        save(mode);
        sync();
    });
    if (mq.addEventListener) mq.addEventListener('change', sync);
    sync();
})();
