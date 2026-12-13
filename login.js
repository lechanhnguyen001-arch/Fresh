document
    .getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        let username =
            document.getElementById("username").value.trim();

        let password =
            document.getElementById("password").value;


        let savedUser =
            localStorage.getItem("freshFoodUser");


        if (!savedUser) {

            alert(
                "Bạn chưa có tài khoản. Vui lòng đăng ký trước!"
            );

            return;
        }


        let user =
            JSON.parse(savedUser);


        if (
            username === user.username &&
            password === user.password
        ) {

            localStorage.setItem(
                "freshFoodLoggedIn",
                "true"
            );

            alert("Đăng nhập thành công!");

            window.location.href = "index.html";

        } else {

            alert(
                "Tên đăng nhập hoặc mật khẩu không đúng!"
            );

        }

    });

    const form = document.getElementById('loginForm');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  console.log("KKKK")
});
const email = document.getElementById("email");
const password = document.getElementById("password");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");  
console.log("Đang thực hiện đăng nhập");