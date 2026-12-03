/* =========================
        CONFIG
========================= */
const API_BASE = "https://backend-scouts.vercel.app/app";

let currentUser = null;

function getToken() {
    console.log(localStorage.getItem("token"));
    return localStorage.getItem("token");
    
    
}

/* =========================
        INIT
========================= */
$(document).ready(function () {

    if (!getToken()) {
        window.location.href = "login.html";
        return;
    }

    const userId = new URLSearchParams(window.location.search).get("id");

    if (!userId) {
        alert("لم يتم العثور على المستخدم");
        return;
    }

    setTodayDate();
    getUserById(userId);
    // loadTotalMembers();

    // الأحداث بتتربط مرة واحدة بس
    $("#attendanceBtn").on("click", recordAttendance);

    $("#editBtn").on("click", function () {
        window.location.href = `../Pages/completeData.html?id=${userId}`;
    });
});

/* =========================
        TODAY DATE
========================= */
function setTodayDate() {
    const now = new Date();
    const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .split("T")[0];

    $("#attendanceDate").val(today);
}

/* =========================
        GET USER
========================= */
function getUserById(id) {
    $.ajax({
        url: `${API_BASE}/user/${id}`,
        method: "GET",
        headers: { authorization: getToken() },

        success: function (response) {
            currentUser = response.data;
            console.log(currentUser);
            

            if (currentUser.profileCompleted === true) {
                showUserProfile(currentUser);
            } else {
                window.location.href = `../Pages/completeData.html?id=${id}`;
            }
        },

        error: function (xhr) {
            console.error("Failed to get user", xhr);
            alert(xhr.responseJSON?.message || "فشل في جلب بيانات المستخدم");
        }
    });
}

/* =========================
        SHOW USER
========================= */
function showUserProfile(user) {
    $("#userName").val(user.name);
    $("#userPhase").val(user.phase);
}

/* =========================
        TOTAL MEMBERS
========================= */
// function loadTotalMembers() {
//     $.ajax({
//         url: `${API_BASE}/user/count`,   // عدّل الـ endpoint حسب الباك اند
//         method: "GET",
//         headers: { authorization: getToken() },

//         success: function (response) {
//             // عدّل اسم الحقل حسب اللي الباك اند بيرجعه
//             $("#totalMembers").text(response.data ?? response.count ?? 0);
//         },

//         error: function (xhr) {
//             console.error("Failed to load total members", xhr);
//         }
//     });
// }

/* =========================
        ATTENDANCE
========================= */
function recordAttendance() {
    const button = $("#attendanceBtn");

    if (button.prop("disabled") || !currentUser) return;

    const date = $("#attendanceDate").val();

    if (!date) {
        alert("اختار تاريخ الحضور");
        return;
    }

    const payload = {
        date: date,
        guide: $("#guide").prop("checked"),
        uniform: $("#uniform").prop("checked"),
        scarf: $("#scarf").prop("checked")
    };

    button.prop("disabled", true).html(`
        <span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
        جاري تسجيل الحضور...
    `);

    $.ajax({
        url: `${API_BASE}/attendance/${currentUser._id}`,
        method: "POST",                         // عدّلها لو الباك اند مستني GET
        contentType: "application/json",
        data: JSON.stringify(payload),
        headers: { authorization: getToken() },

        success: function () {
            button
                .removeClass("btn-primary")
                .addClass("btn-success")
                .html(`<i class="bi bi-check-circle-fill me-2"></i> تم تسجيل الحضور`);

            alert("تم تسجيل الحضور");
            window.location.href = "../index.html";
        },

        error: function (xhr) {
            const message = xhr.responseJSON?.message || "حدث خطأ أثناء تسجيل الحضور";
            alert(message);

            button
                .prop("disabled", false)
                .removeClass("btn-success")
                .addClass("btn-primary")
                .html(`<i class="bi bi-check-circle me-2"></i> تسجيل الحضور`);
        }
    });
}