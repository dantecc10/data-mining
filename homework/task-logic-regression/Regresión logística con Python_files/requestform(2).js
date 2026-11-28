    (function () {
    function isMobile() {
        const userAgent = navigator.userAgent || navigator.vendor || window.opera;
        return /android|iphone|ipad|ipod|blackberry|windows phone|mobile/i.test(userAgent);
    }

    function loadScript(src) {
        const script = document.createElement('script');
        script.src = src;
        script.type = 'text/javascript';
        document.head.appendChild(script);
    }

        if (isMobile()) {
        loadScript('https://ads.themoneytizer.com/s/formatrequest_refactor/formatrequest_refactor_desktop.js?siteId=73746&formatId=28&dType=0');
    } else {
        loadScript('https://ads.themoneytizer.com/s/formatrequest_refactor/formatrequest_refactor_desktop.js?siteId=73746&formatId=28&dType=1');
    }
    })();
