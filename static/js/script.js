document.addEventListener("DOMContentLoaded", function () {
    // Visitor counter (localStorage-based)
    const key   = "visitorCount";
    let   count = parseInt(localStorage.getItem(key) || "9999") + 1;
    localStorage.setItem(key, count);
    const el = document.getElementById("visitor-number");
    if (el) el.textContent = count.toLocaleString("en-IN");

    // Live date/time in IST
    function updateDateTime() {
        const dtEl = document.getElementById("date-time");
        if (!dtEl) return;
        dtEl.textContent = new Date().toLocaleString("en-IN", {
            timeZone:  "Asia/Kolkata",
            hour12:    true,
            weekday:   "short",
            year:      "numeric",
            month:     "short",
            day:       "numeric",
            hour:      "2-digit",
            minute:    "2-digit",
            second:    "2-digit",
        });
    }
    setInterval(updateDateTime, 1000);
    updateDateTime();
});
