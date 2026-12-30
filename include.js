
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

            // 挿入されたscriptを再実行
            const scripts = el.querySelectorAll("script");

            for (const oldScript of scripts) {
                const newScript = document.createElement("script");

                // 属性を引き継ぐ
                for (const attr of oldScript.attributes) {
                    newScript.setAttribute(attr.name, attr.value);
                }

                // 外部スクリプト
                if (oldScript.src) {
                    newScript.src = oldScript.src;
                    await new Promise((resolve, reject) => {
                        newScript.onload = resolve;
                        newScript.onerror = reject;
                        oldScript.replaceWith(newScript);
                    });
                } else {
                    // インラインスクリプト
                    newScript.textContent = oldScript.textContent;
                    oldScript.replaceWith(newScript);
                }
            }

            // HTMLの挿入完了を通知
            el.dispatchEvent(new CustomEvent("included", {
                bubbles: true
            }));

        } catch (error) {
            console.error(error);
        }
    });
});
