
// ===================================
// JAVASCRIPT - WEBSITE SÀI GÒN FOOD
// ===================================

// 1. Thông báo khi trang web tải xong
document.addEventListener("DOMContentLoaded", function () {
    console.log("Website Sài Gòn Food đã tải thành công!");

    // 2. Hiển thị năm hiện tại ở Footer
    const footerYear = document.querySelector("footer .text-center p");

    if (footerYear) {
        footerYear.textContent =
            "© " + new Date().getFullYear() +
            " Sài Gòn Food - Website ẩm thực TP.HCM";
    }

    // 3. Hiệu ứng cuộn đến các mục trong trang
    const navLinks = document.querySelectorAll(
        '.navbar a[href^="#"]'
    );

    navLinks.forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = this.getAttribute("href");

            if (targetId.length > 1) {
                const target = document.querySelector(targetId);

                if (target) {
                    event.preventDefault();

                    target.scrollIntoView({
                        behavior: "smooth"
                    });
                }
            }
        });
    });

});
