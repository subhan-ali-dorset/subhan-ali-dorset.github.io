// Subhan Ali 78243

(() => {

    const GA_ID = 'G-GPTMXQJRBP';
    const INSPECTLET_ID = '1196242182';

    const settings = document.currentScript.dataset;
    let trackingStarted = false;

    function loadScript(url) {

        const script = document.createElement('script');

        script.src = url;
        script.async = true;

        document.head.appendChild(script);

    }

    function startTracking() {

        if (settings.track !== 'home' || trackingStarted) {
            return;
        }

        trackingStarted = true;

        // Google Analytics

        if (/^G-[A-Z0-9]+$/.test(GA_ID)) {

            window['ga-disable-' + GA_ID] = false;

            window.dataLayer = window.dataLayer || [];

            window.gtag = function () {
                window.dataLayer.push(arguments);
            };

            window.gtag('js', new Date());

            window.gtag('config', GA_ID, {
                allow_google_signals: false,
                allow_ad_personalization_signals: false
            });

            loadScript(
                'https://www.googletagmanager.com/gtag/js?id='
                + encodeURIComponent(GA_ID)
            );

        }

        // Inspectlet

        if (/^\d+$/.test(INSPECTLET_ID)) {

            window.__insp = window.__insp || [];

            window.__insp.push([
                'wid',
                Number(INSPECTLET_ID)
            ]);

            if (typeof window.__inspld === 'undefined') {

                window.__inspld = 1;

                loadScript(
                    'https://cdn.inspectlet.com/inspectlet.js?wid='
                    + encodeURIComponent(INSPECTLET_ID)
                    + '&r='
                    + Math.floor(Date.now() / 3600000)
                );

            }

        }

    }

    // Stop optional tracking

    function stopTracking() {

        window['ga-disable-' + GA_ID] = true;

        document.cookie.split(';').forEach(cookie => {

            const name = cookie.split('=')[0].trim();

            if (/^(_ga|_gid|_gat|__insp)/.test(name)) {

                document.cookie =
                    name + '=; Max-Age=0; Path=/';

                document.cookie =
                    name + '=; Max-Age=0; Path=/; Domain='
                    + location.hostname;

            }

        });

        if (trackingStarted) {
            location.reload();
        }

    }

    // Cookie consent message

    if (!window.cookieconsent) {
        return;
    }

    window.cookieconsent.initialise({

        type: 'opt-in',

        revokable: true,

        cookie: {
            name: 'ca2_cookie_choice',
            path: '/',
            expiryDays: 180
        },

        palette: {

            popup: {
                background: '#111827',
                text: '#ffffff'
            },

            button: {
                background: '#f1d600',
                text: '#111827'
            },

            highlight: {
                background: '#f1d600',
                text: '#111827'
            }

        },

        content: {

            message: 'This website uses optional Google Analytics and Inspectlet tracking with your permission.',

            allow: 'Accept analytics',

            deny: 'Reject analytics',

            link: 'Privacy policy',

            href: settings.privacy,

            policy: 'Cookie settings'

        },

        onInitialise: function () {

            if (this.hasConsented()) {
                startTracking();
            }

        },

        onStatusChange: function () {

            if (this.hasConsented()) {
                startTracking();
            } else {
                stopTracking();
            }

        },

        onRevokeChoice: stopTracking

    });

})();