(function () {
    "use strict";

    var P = [
        ["Health Plus", "Appointment booking UI with form validation, toast alerts and routing across pages.", ["React", "JavaScript", "React Router"], 1, "https://github.com/RisheekVaibhav/Health-Plus"],
        ["Aliens Game", "A 2D shooter with its own game loop, collisions and state handling, built without an engine.", ["Python", "Pygame", "OOP"], 1, "https://github.com/RisheekVaibhav/Aliens-Game"],
        ["Cold Email Bot", "Command-line tool that sends personalized emails with rate limits, reconnects and duplicate checks.", ["Python", "SMTP"], 1, "https://github.com/RisheekVaibhav/Cold-Email-Bot"],
        ["Campus Ticket Trail", "Django ticket system for student admin requests with deadline-aware priority, department routing and role-based workflows.", ["Python", "Django", "PostgreSQL", "Bootstrap"], 1, "https://github.com/RisheekVaibhav/Campus_Ticket_Trail"],
        ["IIT Mandi dashboard", "Live sensor dashboard and API for a polyhouse testbed, moved from MERN to Next.js.", ["Next.js", "React", "Node.js", "Express", "MongoDB", "OAuth"], 0],
        ["Octanet store", "E-commerce site built end to end with authentication and a database.", ["JavaScript", "SQL", "Auth"], 0],
        ["Game QA", "Regression, smoke, soak and destructive testing with Jira bug reports.", ["Testing", "Jira"], 0]
    ];

    window.PORTFOLIO_PROJECTS = P;

    var grid = document.querySelector("#pg");
    if (!grid) return;

    P.forEach(function (p) {
        if (p[3]) {
            grid.insertAdjacentHTML(
                "beforeend",
                '<div class="card"><h3>' + p[0] + '</h3><p>' + p[1] + '</p><div>' +
                p[2].map(function (x) { return '<span class="chip">' + x + '</span>'; }).join("") +
                '</div><a class="go" href="' + (p[4] || "https://github.com/RisheekVaibhav") + '" target="_blank" rel="noopener">View on GitHub ↗</a></div>'
            );
        }
    });

    grid.insertAdjacentHTML(
        "beforeend",
        '<div class="card"><h3>IIT Mandi dashboard</h3><p>' + P[4][1] + '</p><div>' +
        P[4][2].map(function (x) { return '<span class="chip">' + x + '</span>'; }).join("") +
        '</div><a class="go" href="#experience">See the role ↓</a></div>'
    );
})();
