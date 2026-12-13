document
    .getElementById("registerForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        let username =
            document.getElementById("username").value.trim();

        let email =
            document.getElementById("email").value.trim();

        let password =
            document.getElementById("password").value;

        let confirmPassword =
            document.getElementById("confirmPassword").value;


        if (password.length < 6) {

            alert(
                "Mật khẩu phải có ít nhất 6 ký tự!"
            );

            return;
        }


        if (password !== confirmPassword) {

            alert(
                "Mật khẩu nhập lại không khớp!"
            );

            return;
        }


        let user = {

            username: username,

            email: email,

            password: password

        };


        localStorage.setItem(
            "freshFoodUser",
            JSON.stringify(user)
        );


        alert(
            "Đăng ký thành công! Vui lòng đăng nhập."
        );


        window.location.href = "login.html";

    });

    