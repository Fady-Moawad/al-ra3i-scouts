function getTokenRole(token) {

    if (!token) {
        return null;
    }

    try {
        const payload = token.split(".")[1];

        if (!payload) {
            return null;
        }

        const base64Payload = payload
            .replace(/-/g, "+")
            .replace(/_/g, "/")
            .padEnd(Math.ceil(payload.length / 4) * 4, "=");

        return JSON.parse(atob(base64Payload)).role;
    } catch (error) {
        console.error("Unable to read role from authentication token.", error);
        return null;
    }
}

$(document).ready(function () {

    const token = localStorage.getItem("token");
    const loginButton = $("#loginButton");
    const logoutButton = $("#logoutButton");

    if (token) {
        logoutButton.removeClass("d-none");
    }

    logoutButton.on("click", function () {
        localStorage.removeItem("token");
        window.location.href = "index.html";
    });

    if (getTokenRole(token) === "admin") {
        loginButton.attr("href", "Pages/dashboard.html");

        loginButton.html(`
            <i class="bi bi-speedometer2 me-2"></i>
            لوحة التحكم
        `);
    } else {
        loginButton.remove();
    }

});