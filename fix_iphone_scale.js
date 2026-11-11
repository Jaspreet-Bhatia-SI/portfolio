const fs = require('fs');
let html = fs.readFileSync('portfolio.html', 'utf8');

html = html.replace(
    /function resizePhone\(\) \{[\s\S]*?\}/,
    `function resizePhone() {
            const wrapper = document.getElementById('phone-scale-wrapper');
            if (wrapper) {
                // Remove JS scaling to rely entirely on CSS svh which handles mobile navbars better
                // Or just use a very safe bounding box
                const h = window.visualViewport ? window.visualViewport.height : window.innerHeight;
                const w = window.visualViewport ? window.visualViewport.width : window.innerWidth;
                const scale = Math.min(1, (w * 0.95) / 350, (h * 0.85) / 660);
                wrapper.style.transform = \`scale(\${scale})\`;
            }
        }`
);

html = html.replace(/<div id="phone-scale-wrapper" class="([^"]+)" style="[^"]*">/, '<div id="phone-scale-wrapper" class="$1" style="transform-origin: center center;">');

fs.writeFileSync('portfolio.html', html);
