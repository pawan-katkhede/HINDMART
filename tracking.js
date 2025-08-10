(function () {
    const storageKey = "userPageVisits";
    const totalVisitsKey = "totalSiteVisits";
    const timeSpentKey = "pageTimeSpent";
    const page = window.location.pathname;
    const now = new Date().toISOString();

    // Load stored data
    let visitsData = JSON.parse(localStorage.getItem(storageKey)) || {};
    let totalSiteVisits = JSON.parse(localStorage.getItem(totalVisitsKey)) || 0;
    let timeSpentData = JSON.parse(localStorage.getItem(timeSpentKey)) || {};

    // Increment total site visits only when landing on index.html
    if (page === "/index.html") {
        totalSiteVisits += 1;
        localStorage.setItem(totalVisitsKey, JSON.stringify(totalSiteVisits));
    }

    // Page visits tracking
    if (!visitsData[page]) {
        visitsData[page] = {
            firstVisit: now,
            lastVisit: now,
            visitCount: 1,
            viewedFullPage: false,
            fullPageViewTime: null,
            totalTimeSpent: 0 // in seconds
        };
    } else {
        visitsData[page].lastVisit = now;
        visitsData[page].visitCount += 1;
    }

    // Track scroll to bottom
    window.addEventListener("scroll", function () {
        if (!visitsData[page].viewedFullPage) {
            const scrolledToBottom =
                window.innerHeight + window.scrollY >= document.body.offsetHeight;
            if (scrolledToBottom) {
                visitsData[page].viewedFullPage = true;
                visitsData[page].fullPageViewTime = new Date().toISOString();
                localStorage.setItem(storageKey, JSON.stringify(visitsData));
            }
        }
    });

    // Track time spent on page
    let startTime = Date.now();
    window.addEventListener("beforeunload", function () {
        let endTime = Date.now();
        let timeSpent = Math.floor((endTime - startTime) / 1000); // in seconds

        visitsData[page].totalTimeSpent += timeSpent;
        timeSpentData[page] = visitsData[page].totalTimeSpent;

        // Save all updates
        localStorage.setItem(storageKey, JSON.stringify(visitsData));
        localStorage.setItem(timeSpentKey, JSON.stringify(timeSpentData));
    });

    // Save initial data
    localStorage.setItem(storageKey, JSON.stringify(visitsData));
})();
