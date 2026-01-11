const toggleBtn = document.querySelector("#toggle-btn")
const sidebar = document.querySelector("#sidebar")
const content = document.querySelector(".content-area")

toggleBtn.addEventListener("click",()=>{
    if (window.innerWidth <= 768) {
        sidebar.classList.toggle("show"); // mobile overlay
      } else {
        sidebar.classList.toggle("hide"); // desktop push
      }
})