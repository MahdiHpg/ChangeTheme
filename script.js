const $ = document;

// * way 1 - with dynamic arrays
// let cardHeadElem = $.querySelector(".card-head");
// let userNameElem = $.querySelector(".userName");
// let actTitleElem = $.querySelectorAll(".actTitle");
// let followBtnElem = $.querySelector(".followBtn");
// let sendMsgBtnElem = $.querySelector(".sendMsgBtn");
// let chooseThemeElem = $.querySelector(".chooseTheme");

// let colors = [
//   "orange",
//   "green",
//   "red",
//   "blue",
//   "yellow",
//   "purple",
//   "tomato",
//   "cyan",
//   "brown",
//   "yellowgreen",
// ];

// function prepareColorsBtn() {
//   colors.forEach((color) => {
//     chooseThemeElem.insertAdjacentHTML(
//       "beforeend",
//       `
//         <button class="btnColors" style="background-color: ${color}"
//                 onclick="btnClickHandler('${color}')"></button>
//        `
//     );
//   });
// }

// function btnClickHandler(colorChoosed) {
//   cardHeadElem.style.backgroundColor = colorChoosed;
//   userNameElem.style.color = colorChoosed;
//   followBtnElem.style.backgroundColor = colorChoosed;
//   sendMsgBtnElem.style.borderColor = colorChoosed;
//   actTitleElem.style.color = colorChoosed;
// }

// $.body.addEventListener("load", prepareColorsBtn());

// * way 2 - with dataset and css root variables
let btnColors = $.querySelectorAll(".btnColors");

btnColors.forEach((btn) => {
  btn.addEventListener("click", (event) => {
    let themeColor = event.target.dataset.themecolor;
    console.log(event.target.dataset);

    document.documentElement.style.setProperty("--themeColor", themeColor);
  });
});
