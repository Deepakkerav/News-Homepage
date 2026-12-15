const menu = document.getElementById("navMenuImg");
const main = document.querySelector("main");
// const nek = document.querySelector('#navMenuImg');
const ul = document.querySelector("ul");
console.log(menu);
console.dir(main);
menu.addEventListener("click", () => {
  console.log("That are clickiable");

  if (main.clientWidth < 700) {
    if (menu.getAttribute("src") == "./assets/images/icon-menu-close.svg") {
      menu.src = "./assets/images/icon-menu.svg";
      ul.style.display = "none";
      console.log("that are condition");
    } else {
      menu.src = "./assets/images/icon-menu-close.svg";
      ul.style.display = "block";
      console.log("hii");
    }
  }
});
const read = document.querySelector(".readmore");
read.addEventListener("click", () => {
  const toogle = document.querySelector(".toogle");
  if (toogle.style.display == "none") {
    toogle.style.display = "block";
  } else {
    toogle.style.display = "none";
  }
});