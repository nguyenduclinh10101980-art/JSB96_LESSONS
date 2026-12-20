const theme_btn=document.getElementById("theme-btn")
theme_btn.addEventListener("click", function())     {
    const current_theme=document.documentElement.getAttribute("data-bs-theme");
    if (current_theme === "light"){
        document.documentElement.getAttribute("data-bs-theme","dark")
        theme_btn.innerText="dark"
    }else {
        document.documentElement.getAttribute("data-bs-theme","light")
        theme_btn.innerText="light"

    }

}