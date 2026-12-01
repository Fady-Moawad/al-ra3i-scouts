
$(document).ready(function () {

    // const registerApiUrl = "https://backend-scouts.vercel.app/app/register";
    const registerApiUrl = "https://backend-scouts.vercel.app/app/register";

    const form = $("#registerForm");

    const registerBtn = $("#registerBtn");

    const btnText = $("#btnText");

    const btnSpinner = $("#btnSpinner");

    // Loading State
    function setLoading(loading) {

        registerBtn.prop("disabled", loading);

        btnSpinner.toggleClass("d-none", !loading);

        btnText.text(
            loading ? "جاري إنشاء الحساب..." : "إنشاء الحساب"
        );

    }


    // Registration Submit
    form.on("submit", async function (e) {

        e.preventDefault();

        if (!this.checkValidity()) {

            e.stopPropagation();

            form.addClass("was-validated");

            return;

        }


        const userData = {

            name: $("#name").val().trim(),

            email: $("#email").val().trim(),

            phone: $("#phone").val().trim(),

            phase: $("#phase").val(),

            gender: $("#gender").val(),

            password: $("#password").val()

        };


        try {
            setLoading(true);
            const response = await fetch(registerApiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(userData)
            });

            let responseData;

            try {
                responseData = await response.json();
            } catch {
                throw new Error("استجابة الخادم غير صالحة.");
            }

            if (!response.ok) {
                throw new Error(responseData.message || "حدث خطأ أثناء إنشاء الحساب.");
            }

            alert(responseData.message || "تم إنشاء الحساب بنجاح.");
            window.location.href = "login.html";

        } catch (error) {

            console.error(error);

            alert(error.message || "تعذر الاتصال بالخادم.");

        } finally {

            setLoading(false);

        }

    });

});
