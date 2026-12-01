$(document).ready(function () {

    // =========================
    // CHECK LOGIN
    // =========================

    const token = localStorage.getItem("token");

    if (!token) {

        window.location.href = "../Pages/login.html";

        return;

    }


    // =========================
    // LOAD DASHBOARD
    // =========================

    loadDashboard();

});



/* =========================
        LOAD DASHBOARD
========================= */

function loadDashboard() {

    const token = localStorage.getItem("token");


    // =========================
    // BUILD URL
    // =========================

    const url = "https://backend-scouts.vercel.app/app/dashboard";

    // =========================
    // API REQUEST
    // =========================

    $.ajax({

        url: url,

        method: "POST",

        headers: {

            authorization: token

        },


        success: function (response) {

            console.log("Dashboard response:");
            console.log(response);


            const data = response.data;


            // =========================
            // UPDATE CARDS
            // =========================

            $("#totalUsers")
                .text(data.totalUsers);


            $("#jawala").text(data.jawala);

            $("#motakadem").text(data.motakadem);

            $("#mobtade2").text(data.mobtade2);

            $("#ashbal").text(data.ashbal);


            // =========================
            // UPDATE CHART
            // =========================

            updateTeamChart(
                data.jawala,
                data.motakadem,
                data.mobtade2,
                data.ashbal
            );

        },


        error: function (xhr) {

            console.error("Dashboard error:");
            console.error(xhr);


            if (xhr.status === 401) {

                localStorage.removeItem("token");

                window.location.href = "login.html";

                return;

            }


            alert("فشل في تحميل بيانات لوحة التحكم");

        }

    });

}



/* =========================
        CHART
========================= */

let teamChart = null;



function updateTeamChart(jawala, motakadem, mobtade2, ashbal) {

    const ctx = document.getElementById("teamChart");


    // =========================
    // DESTROY OLD CHART
    // =========================

    if (teamChart) {

        teamChart.destroy();

    }


    // =========================
    // CREATE CHART
    // =========================

    teamChart = new Chart(ctx, {

        type: "doughnut",

        data: {

            labels: [
                "جوالة",
                "متقدم ورائدات",
                "مبتدئ ومرشدات",
                "أشبال وزهرات"
            ],

            datasets: [

                {

                    data: [jawala, motakadem, mobtade2, ashbal],

                    borderWidth: 0

                }

            ]

        },

        options: {

            responsive: true,

            maintainAspectRatio: false,

            plugins: {

                legend: {

                    display: true,

                    position: "bottom"

                }

            }

        }

    });

}