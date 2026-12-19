const form = document.getElementById("contact-form");
const btn = document.getElementById("cf-btn");
const statusEl = document.getElementById("cf-status");

if (form && btn && statusEl) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (location.protocol === "file:") {
            statusEl.className = "cf-msg err";
            statusEl.textContent = "Contact form needs a live site or local server (http://) to send emails.";
            return;
        }

        btn.disabled = true;
        btn.textContent = "Sending...";
        statusEl.className = "cf-msg";
        statusEl.textContent = "";

        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 20000);

        try {
            const res = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
                signal: ctrl.signal
            });
            const data = await res.json().catch(() => ({}));
            if (!res.ok || !data.success) throw new Error(data.message || "failed");
            form.reset();
            statusEl.className = "cf-msg ok";
            statusEl.textContent = "Message sent! I'll get back to you soon.";
        } catch (err) {
            statusEl.className = "cf-msg err";
            statusEl.textContent = err.name === "AbortError"
                ? "Request timed out. Check your connection or email me directly at "
                : "Something went wrong. Please try again or email me at ";
            const mail = document.createElement("a");
            mail.href = "mailto:me.risheekvaibhav@gmail.com";
            mail.textContent = "me.risheekvaibhav@gmail.com";
            statusEl.appendChild(mail);
            statusEl.append(".");
        } finally {
            clearTimeout(timer);
            btn.disabled = false;
            btn.textContent = "Send message";
        }
    });
}
