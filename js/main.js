
/* =================================
   THE SHAKESPEARE LIBRARY
   Main JavaScript
================================= */

// A-Z 字母導覽
const alphabetLinks = document.querySelectorAll(".alphabet a");

// 目前選擇的字母
let selectedLetter = null;

// 點擊字母時的互動
alphabetLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const letter = link.textContent.trim();

    selectedLetter = letter;

    // 移除其他字母的選取狀態
    alphabetLinks.forEach((item) => {
      item.classList.remove("active");
    });

    // 標記目前選擇的字母
    link.classList.add("active");

    console.log("目前選擇的字母：", selectedLetter);
  });
});

// 網站初始化
document.addEventListener("DOMContentLoaded", () => {
  console.log("The Shakespeare Library 已成功載入。");
});
