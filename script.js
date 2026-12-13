/* =====================================================
   FRESH FOOD
   SCRIPT CỬA HÀNG
===================================================== */


/* =====================================================
   DỮ LIỆU SẢN PHẨM
===================================================== */

const products = {

    sale: [
    {
        name: "Nho tươi",
        category: "promotion",
        price: 60000,
        oldPrice: 100000,
        image: "https://i.pinimg.com/1200x/b3/40/9f/b3409feece406e81c2a33ca9ab5b3265.jpg"
    },
    {
        name: "Ba chỉ bò",
        category: "promotion",
        price: 90000,
        oldPrice: 150000,
        image: "https://i.pinimg.com/736x/be/59/08/be5908b472523baa6a50f129835e9b5b.jpg"
    },
    {
        name: "Cánh gà",
        category: "promotion",
        price: 45000,
        oldPrice: 75000,
        image: "https://i.pinimg.com/1200x/64/cb/10/64cb1093d627639e180287f3129aa3ca.jpg"
    },
    {
        name: "Dưa lưới",
        category: "promotion",
        price: 30000,
        oldPrice: 50000,
        image: "https://i.pinimg.com/736x/a1/e4/ea/a1e4eac76f3db4749fad206ec0f7cd15.jpg"
    },
    {
        name: "Củ cải trắng",
        category: "promotion",
        price: 24000,
        oldPrice: 40000,
        image: "https://i.pinimg.com/736x/36/d0/40/36d0404b3cc5d2580bd638ec0a0f94ea.jpg"
    }
],

    /* ================= RAU CỦ ================= */

    vegetable: [

        {
            name: "Cà rốt",
            price: 25000,
            image: "https://images.unsplash.com/photo-1445282768818-728615cc910a?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Cải bẹ xanh",
            price: 18000,
            image: "https://th.bing.com/th/id/R.0a286a193c661183cdc5393a7ef73675?rik=l%2bTJAO9lZ3zrgw&riu=http%3a%2f%2fedenshk.com%2fcdn%2fshop%2fproducts%2fchoisum.jpg%3fv%3d1590308175&ehk=B6TwWsfVIfBlbuQeXFvOw%2bnJhgj1HLPY%2bz6GDEMI5aA%3d&risl=&pid=ImgRaw&r=0"
        },

        {
            name: "Khoai tây",
            price: 30000,
            image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Cà chua",
            price: 22000,
            image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Bông cải xanh",
            price: 35000,
            image: "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?auto=format&fit=crop&w=700&q=80"
        }

    ],


    /* ================= TRÁI CÂY ================= */

    fruit: [

        {
            name: "Táo",
            price: 55000,
            image: "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Cam",
            price: 40000,
            image: "https://images.unsplash.com/photo-1547514701-42782101795e?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Chuối",
            price: 30000,
            image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Dâu tây",
            price: 70000,
            image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Việt quất",
            price: 95000,
            image: "https://images.unsplash.com/photo-1498557850523-fd3d118b962e?auto=format&fit=crop&w=700&q=80"
        }

    ],


    /* ================= GIA CẦM ================= */

    poultry: [

        {
            name: "Gà ta",
            price: 120000,
            image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Ức gà",
            price: 95000,
            image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Đùi gà",
            price: 110000,
            image: "https://th.bing.com/th/id/OIP.niG6eHqLXjUWdWXHTk6a4QHaE7?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
        },

        {
            name: "Trứng gà",
            price: 35000,
            image: "https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Thịt vịt",
            price: 115000,
            image: "https://static.vecteezy.com/system/resources/thumbnails/007/764/650/small_2x/fresh-duck-meat-for-food-raw-duck-breast-with-herb-spices-ready-to-cook-on-wooden-cutting-board-free-photo.JPG"
        }

    ],


    /* ================= GIA SÚC ================= */

    beef: [

        {
            name: "Thịt bò",
            price: 220000,
            image: "https://images.unsplash.com/photo-1603048297172-c92544798d5a?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Thịt heo",
            price: 150000,
            image: "https://images.unsplash.com/photo-1602470520998-f4a52199a3d6?auto=format&fit=crop&w=700&q=80"
        },

        {
            name: "Thịt dê",
            price: 190000,
            image: "https://dehanoi.vn/wp-content/uploads/2024/03/bd122252-5a7c-400e-a17b-d6132ffcaa52.jpg"
        },

        {
            name: "Sườn heo",
            price: 175000,
            image: "https://ligru.com/wp-content/uploads/2023/05/suon-heo-lam-mon-gi-ngon-2.jpg"
        },

        {
            name: "Thịt bê",
            price: 210000,
            image: "https://monngonmoingay.com/wp-content/uploads/2024/07/Meo-chon-thit-be-tuoi-ngon-va-so-che-khong-con-mui-hoi-MNMN-1.jpg"
        }

    ],

    /* ================= CÁ ================= */

    fish: [
     {
        name: "Cá hồi",
        price: 180000,
        image: "https://i.pinimg.com/1200x/cc/63/79/cc637918c09274e0f196696fc8336827.jpg"
     },
     {
        name: "Cá basa",
        price: 50000,
        image: "https://i.pinimg.com/736x/a3/e4/24/a3e42475f1c65888a42a8817d78d394e.jpg"
     },
     { 
        name: "Cá rô phi",
        price: 65000,
        image: "https://i.pinimg.com/736x/10/94/da/1094da18c439cfc58e3cf88be668d621.jpg"
     },
     {
        name: "Cá thu",
        price: 120000,
        image: "https://i.pinimg.com/736x/36/6d/4a/366d4a4cecc784b7582f10f31a6a1de1.jpg"
     },
     {
        name: "Cá chép",
        price: 70000,
        image: "https://i.pinimg.com/736x/37/b6/7e/37b67e94c57a66056ad8b5c14ed1f555.jpg"
     }
    ],



};


/* =====================================================
   TÊN DANH MỤC
===================================================== */

const categoryNames = {
    sale: "🔥 Khuyến mãi",
    vegetable: "Rau củ",
    fruit: "Trái cây",
    poultry: "Thịt gia cầm",
    beef: "Thịt gia súc"
};


/* =====================================================
   GIỎ HÀNG
===================================================== */

let cart = [];


/* =====================================================
   HIỂN THỊ DANH MỤC
===================================================== */

function showCategory(category, button) {

    document
        .querySelectorAll(".category")
        .forEach(function(item) {

            item.classList.remove("active");

        });


    if (button) {

        button.classList.add("active");

    }


    document
        .getElementById("category-title")
        .innerText =
        categoryNames[category];


    document
        .getElementById("product-count")
        .innerText =
        products[category].length +
        " sản phẩm";


    const productList =
        document.getElementById(
            "product-list"
        );


    productList.innerHTML = "";


    products[category].forEach(
        function(product, index) {

            productList.innerHTML += `

                <div class="product-card">

                    <div class="product-image">

    <img
        src="${product.image}"
        alt="${product.name}"
    >

    ${
    product.oldPrice
    ? `<span class="sale-badge">-40%</span>`
    : ""
}

</div>


                    <div class="product-info">

                        <h3>
                            ${product.name}
                        </h3>

                        <p>
                            Sản phẩm tươi ngon mỗi ngày
                        </p>

<div class="product-bottom">

    <span class="price">
        ${
            product.oldPrice
            ? `
                <span class="old-price">
                    ${formatMoney(product.oldPrice)}
                </span>

                <span class="sale-price">
                    ${formatMoney(product.price)}
                </span>
            `
            : formatMoney(product.price)
        }
    </span>

                            <button
                                class="add-cart"
                                onclick="
                                    addToCart(
                                        '${category}',
                                        ${index}
                                    )
                                ">

                                + Thêm

                            </button>

                        </div>

                    </div>

                </div>

            `;

        }
    );


    /* Cuộn tới sản phẩm */

    setTimeout(function() {

        document
            .getElementById("products")
            .scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

    }, 100);

}


/* =====================================================
   THÊM VÀO GIỎ
===================================================== */

   function addToCart(category, index) {
    const loggedIn = localStorage.getItem("freshFoodLoggedIn");

    if (loggedIn !== "true") {
        alert("Vui lòng đăng nhập trước khi mua hàng!");
        window.location.href = "login.html";
        return;
    }

    const product = products[category][index];

    const existing = cart.find(item => item.name === product.name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1
        });
    }

    updateCart();
    openCart();
}


/* =====================================================
   CẬP NHẬT GIỎ
===================================================== */

function updateCart() {

    const items =
        document.getElementById(
            "cart-items"
        );


    const count =
        document.getElementById(
            "cart-count"
        );


    const total =
        document.getElementById(
            "cart-total"
        );


    let totalQuantity = 0;

    let totalPrice = 0;


    cart.forEach(function(item) {

        totalQuantity +=
            item.quantity;

        totalPrice +=
            item.price *
            item.quantity;

    });


    count.innerText =
        totalQuantity;


    total.innerText =
        formatMoney(totalPrice);


    if (cart.length === 0) {

        items.innerHTML = `

            <p class="empty-cart">
                Giỏ hàng đang trống
            </p>

        `;

        return;

    }


    items.innerHTML = "";


    cart.forEach(function(item, index) {

        items.innerHTML += `

            <div class="cart-item">

                <div class="cart-item-image">

                    <img
                        src="${item.image}"
                        alt="${item.name}"
                    >

                </div>


                <div class="cart-item-info">

                    <h4>
                        ${item.name}
                    </h4>

                    <p>
                        ${formatMoney(item.price)}
                    </p>


                    <div class="quantity">

                        <button
                            onclick="
                                changeQuantity(
                                    ${index},
                                    -1
                                )
                            ">

                            −

                        </button>


                        <span>
                            ${item.quantity}
                        </span>


                        <button
                            onclick="
                                changeQuantity(
                                    ${index},
                                    1
                                )
                            ">

                            +

                        </button>

                    </div>

                </div>


                <button
                    class="remove"
                    onclick="
                        removeCart(${index})
                    ">

                    ×

                </button>

            </div>

        `;

    });

}


/* =====================================================
   TĂNG / GIẢM
===================================================== */

function changeQuantity(index, amount) {

    if (!cart[index]) {
        return;
    }


    cart[index].quantity += amount;


    if (cart[index].quantity <= 0) {

        cart.splice(index, 1);

    }


    updateCart();

}


/* =====================================================
   XÓA
===================================================== */

function removeCart(index) {

    cart.splice(index, 1);

    updateCart();

}


/* =====================================================
   MỞ GIỎ
===================================================== */

function openCart() {

    document
        .getElementById("cart-sidebar")
        .classList.add("show");


    document
        .getElementById("cart-overlay")
        .classList.add("show");

}


/* =====================================================
   ĐÓNG GIỎ
===================================================== */

function closeCart() {

    document
        .getElementById("cart-sidebar")
        .classList.remove("show");


    document
        .getElementById("cart-overlay")
        .classList.remove("show");

}


/* =====================================================
   ĐẶT HÀNG
===================================================== */





/* =====================================================
   TÀI KHOẢN
===================================================== */

function checkAccount() {

    const loggedIn =
        localStorage.getItem(
            "freshFoodLoggedIn"
        );


    const savedUser =
        localStorage.getItem(
            "freshFoodUser"
        );


    const avatar =
        document.getElementById(
            "avatar"
        );


    const menuAvatar =
        document.getElementById(
            "menu-avatar"
        );


    const userName =
        document.getElementById(
            "user-name"
        );


    const menuName =
        document.getElementById(
            "menu-user-name"
        );


    const menuEmail =
        document.getElementById(
            "menu-user-email"
        );


    /* CHƯA ĐĂNG NHẬP */

    if (
        loggedIn !== "true" ||
        !savedUser
    ) {

        avatar.innerText = "?";

        menuAvatar.innerText = "?";

        userName.innerText =
            "Đăng nhập";

        menuName.innerText =
            "Tài khoản";

        menuEmail.innerText =
            "Chưa đăng nhập";

        return;

    }


    try {

        const user =
            JSON.parse(savedUser);


        const username =
            user.username ||
            "User";


        const email =
            user.email ||
            "";


        const firstLetter =
            username
                .charAt(0)
                .toUpperCase();


        avatar.innerText =
            firstLetter;


        menuAvatar.innerText =
            firstLetter;


        userName.innerText =
            username;


        menuName.innerText =
            username;


        menuEmail.innerText =
            email;

    }

    catch (error) {

        console.log(error);

    }

}


/* =====================================================
   MENU TÀI KHOẢN
===================================================== */

function toggleAccountMenu() {

    const menu =
        document.getElementById(
            "account-menu"
        );


    menu.classList.toggle("show");

}


/* =====================================================
   TÀI KHOẢN CỦA TÔI
===================================================== */

function viewAccount() {

    const savedUser =
        localStorage.getItem(
            "freshFoodUser"
        );


    if (!savedUser) {

        window.location.href =
            "login.html";

        return;

    }


    const user =
        JSON.parse(savedUser);


    alert(
        "TÀI KHOẢN CỦA BẠN\n\n" +
        "Tên đăng nhập: " +
        user.username +
        "\nEmail: " +
        user.email
    );

}


/* =====================================================
   ĐĂNG NHẬP / ĐĂNG XUẤT
===================================================== */

function handleAccount() {

    const loggedIn =
        localStorage.getItem(
            "freshFoodLoggedIn"
        );


    /* CHƯA ĐĂNG NHẬP */

    if (loggedIn !== "true") {

        window.location.href =
            "login.html";

        return;

    }


    /* ĐĂNG XUẤT */

    const confirmLogout =
        confirm(
            "Bạn có muốn đăng xuất không?"
        );


    if (confirmLogout) {

        localStorage.removeItem(
            "freshFoodLoggedIn"
        );


        location.reload();

    }

}


/* =====================================================
   ĐI ĐẾN DANH MỤC
===================================================== */

function goToCategories() {

    document
        .getElementById("categories")
        .scrollIntoView({

            behavior: "smooth"

        });

}


/* =====================================================
   ĐỊNH DẠNG TIỀN
===================================================== */

function formatMoney(number) {

    return number.toLocaleString(
        "vi-VN"
    ) + "đ";

}


/* =====================================================
   CLICK RA NGOÀI MENU
===================================================== */

document.addEventListener(
    "click",
    function(event) {

        const accountArea =
            document.querySelector(
                ".account-area"
            );


        const menu =
            document.getElementById(
                "account-menu"
            );


        if (
            accountArea &&
            menu &&
            !accountArea.contains(
                event.target
            )
        ) {

            menu.classList.remove(
                "show"
            );

        }

    }
);


/* =====================================================
   KHỞI ĐỘNG
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        const firstCategory =
            document.querySelector(
                ".category"
            );


        /* Hiện rau củ */

        showCategory(
            "sale",
            firstCategory
        );


        /* Kiểm tra tài khoản */

        checkAccount();


        /* Cập nhật giỏ */

        updateCart();

    }
);


function order() {

    // Kiểm tra đăng nhập
    if (localStorage.getItem("freshFoodLoggedIn") !== "true") {
        alert("Vui lòng đăng nhập trước khi đặt hàng!");
        window.location.href = "login.html";
        return;
    }

    // Kiểm tra giỏ hàng
    if (!cart || cart.length === 0) {
        alert("Giỏ hàng đang trống!");
        return;
    }

    // Lưu đầy đủ thông tin sản phẩm, bao gồm ảnh
    const items = cart.map(item => ({
        name: item.name,
        price: Number(item.price),
        quantity: Number(item.quantity || 1),
        image: item.image || item.img || item.imageUrl || ""
    }));

    // Tính tổng tiền
    const total = items.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    // Tạo đơn hàng
    const orderData = {
        id: "FF" + Date.now(),
        date: new Date().toLocaleString("vi-VN"),
        items: items,
        total: total
    };

    // Lưu đơn hàng
    localStorage.setItem(
        "freshFoodLastOrder",
        JSON.stringify(orderData)
    );

    // Chuyển sang trang thanh toán
    window.location.href = "checkout.html";
}

