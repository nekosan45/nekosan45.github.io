
// include.js

document.addEventListener("DOMContentLoaded", () => {
    const targets = document.querySelectorAll("[data-include]");

    targets.forEach(async (el) => {
        const file = el.dataset.include;

        try {
            const response = await fetch(file);

            if (!response.ok) {
                throw new Error(`${file} の読み込みに失敗`);
            }

            el.innerHTML = await response.text();

            // HTMLの挿入完了を通知
            el.dispatchEvent(new CustomEvent("included", {
                bubbles: true
            }));

        } catch (error) {
            console.error(error);
        }
    });
});
