const form = document.getElementById("contact-form");
const btn = document.getElementById("cf-btn");
const statusEl = document.getElementById("cf-status");

if (form && btn && statusEl) {
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (location.protocol === "file:") {
            statusEl.className = "cf-msg err";
            statusEl.textContent = "FormSubmit needs a live site or local server (http://) to send emails.";
            return;
        }

        btn.disabled = true;
        btn.textContent = "Sending...";
        statusEl.className = "cf-msg";
        statusEl.textContent = "";

        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 8000);

        try {
            const res = await fetch("https://formsubmit.co/ajax/me.risheekvaibhav@gmail.com", {
                method: "POST",
                headers: { Accept: "application/json" },
                body: new FormData(form),
                signal: ctrl.signal
            });
            if (!res.ok) throw new Error("failed");
            form.reset();
            statusEl.className = "cf-msg ok";
            statusEl.textContent = "Message sent! I'll get back to you soon.";
        } catch (err) {
            statusEl.className = "cf-msg err";
            statusEl.textContent = err.name === "AbortError"
                ? "Request timed out. Check your connection or try again."
                : "Something went wrong, try again in a bit.";
        } finally {
            clearTimeout(timer);
            btn.disabled = false;
            btn.textContent = "Send message";
        }
    });
}
