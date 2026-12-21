
/* =================================
   THE SHAKESPEARE LIBRARY
   Vocabulary Interaction
================================= */

const alphabetLinks = document.querySelectorAll(".alphabet a");
const displayArea = document.getElementById("word-display");

// 顯示單字卡
function showWord(letter) {

  const wordData = vocabulary.find(
    (item) => item.letter === letter
  );

  if (!wordData) return;

  const imagePlaceholder = `
    <div class="word-image-placeholder">
      IMAGE COMING SOON
    </div>
  `;

  displayArea.innerHTML = `
    <div class="word-card">

      <div class="word-visual">
        <img
          class="word-image"
          src="${wordData.image}"
          alt="${wordData.word}"
          onerror="this.outerHTML='<div class=&quot;word-image-placeholder&quot;>IMAGE COMING SOON</div>'"
        >
      </div>

      <div class="word-information">

        <p class="word-letter">
          LETTER ${wordData.letter}
        </p>

        <h3 class="word-title">
          ${wordData.word}
        </h3>

        <p class="word-ipa">
          ${wordData.ipa}
        </p>

        <p class="word-meaning">
          ${wordData.meaning}
        </p>

        <hr class="word-divider">

        <div class="audio-buttons">

          <button
            class="audio-button"
            data-audio="${wordData.wordAudio}"
          >
            ▶ 單字發音
          </button>

          <button
            class="audio-button"
            data-audio="${wordData.sentenceAudio}"
          >
            ▶ 例句發音
          </button>

        </div>

        <hr class="word-divider">

        <p class="quote-label">
          IN SHAKESPEARE'S WORDS
        </p>

        <p class="quote-placeholder">
          完整莎士比亞原文與作品出處將於核對後加入。
        </p>

      </div>
    </div>
  `;

  // 圖片載入失敗時使用替代畫面
  const wordImage = displayArea.querySelector(".word-image");

  if (wordImage) {
    wordImage.addEventListener("error", () => {
      wordImage.outerHTML = imagePlaceholder;
    }, { once: true });
  }

  // 音檔播放
  const audioButtons = displayArea.querySelectorAll("[data-audio]");

  audioButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const audioPath = button.dataset.audio;

      const audio = new Audio(audioPath);

      audio.play().catch(() => {
        alert("音檔目前無法播放，請確認音檔路徑與檔案是否已上傳。");
      });
    });
  });
}

// A-Z 字母點擊
alphabetLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    event.preventDefault();

    const letter = link.textContent.trim();

    alphabetLinks.forEach((item) => {
      item.classList.remove("active");
    });

    link.classList.add("active");

    showWord(letter);

  });

});

// 網站初始化
console.log("The Shakespeare Library 已成功載入。");
console.log("目前共有", vocabulary.length, "個單字。");
