
document.head.children[2].innerHTML = "как получить размер елемента через js"


const blockWrapper = document.querySelector(".block_wrapper");
const btn1 = document.querySelector(".btn1");
const block = document.querySelector(".block");
const scrollTopbtn = document.querySelector(".scrollTop");

const rightBtn = document.querySelector(".rightBtn");
const leftBtn = document.querySelector(".leftBtn");
const topBtn = document.querySelector(".top");

// Показать размеры
btn1.addEventListener("click", () => {
    console.log("Ширина:", blockWrapper.scrollWidth);
    console.log("Высота:", blockWrapper.scrollHeight);
});

// Прокрутка вниз
scrollTopbtn.addEventListener("click", () => {
    blockWrapper.scrollTo({
        top: blockWrapper.scrollHeight - blockWrapper.clientHeight,
        behavior: "smooth"
    });
});

// Прокрутка вправо
rightBtn.addEventListener("click", () => {
    blockWrapper.scrollTo({
        left: blockWrapper.scrollWidth - blockWrapper.clientWidth,
        behavior: "smooth"
    });
});

// Прокрутка влево
leftBtn.addEventListener("click", () => {
    blockWrapper.scrollTo({
        left: 0,
        behavior: "smooth"
    });
});

// Прокрутка вверх
topBtn.addEventListener("click", () => {
    blockWrapper.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
