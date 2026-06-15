const fs = require('fs');

const cssPath = 'd:/Git.Hub/Estudio-Vibe/my-react-app/style.css';
let css = fs.readFileSync(cssPath, 'utf8');

// 1. Fix inner widths
css = css.replace(/\.container-inner\s*\{[^}]*width:\s*var\(--width-section-inner\);/g, '.container-inner {\n  width: var(--width-section-inner);'); // keep this as is or change? Wait, if they made width-section-inner 1200px, maybe container-inner IS 1200px? Let's check page.html. There is no container-inner.
css = css.replace(/(\.hero-inner\s*\{[^}]*width:\s*)var\(--width-section-inner\)/g, '$1var(--width-section)');
css = css.replace(/(\.about-inner\s*\{[^}]*width:\s*)var\(--width-section-inner\)/g, '$1var(--width-section)');
css = css.replace(/(\.skill-inner\s*\{[^}]*width:\s*)var\(--width-section-inner\)/g, '$1var(--width-section)');

// 2. hero-inner alignment and padding
css = css.replace(/(\.dasktop-section-hero\s*\{[\s\S]*?)(height:\s*1188px;)/, '$1$2\n  padding-top: 48px;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  align-items: flex-start;');
css = css.replace(/(\.dasktop-section-hero \.hero-inner\s*\{[\s\S]*?)align-items:\s*flex-start;/, '$1align-items: center;');
css = css.replace(/\s*padding-top:\s*48px;(\s*\n*\s*\})/, '$1'); // remove padding-top from hero-inner

// 3. Fix section-deco-title left/top
// Figma: left-[-109px] top-[-139px] w-[351.159px] h-[182.539px]
// CX = -109 + 351.159 / 2 = 66.58
// CY = -139 + 182.539 / 2 = -47.73
css = css.replace(/(\.dasktop-section-about \.section-main-title \.section-deco-title\s*\{[^}]*?)left:\s*-109px;\s*top:\s*-89px;/, '$1left: 66.58px;\n  top: -47.73px;');
css = css.replace(/(\.dasktop-section-about \.section-main-title \.section-deco-title\s*\{[^}]*?transform:\s*)rotate\(-13deg\);/, '$1translate(-50%, -50%) rotate(-13deg);');

// 4. Fix skill-text-* positions
const skillReplacements = {
  '1': { cx: 655 + 481/2, cy: 13 + 160/2, r: 0 },
  '2': { cx: 562.46 + 656.105/2, cy: 162.95 + 225.678/2, r: -5.94 },
  '3': { cx: 485 + 708.049/2, cy: 377 + 232.808/2, r: 6.09 },
  '4': { cx: 535 + 499.512/2, cy: 589 + 195.798/2, r: -4.25 },
  '5': { cx: 602 + 675/2, cy: 786 + 160/2, r: 0 },
  '6': { cx: 361 + 895.899/2, cy: 927 + 251.748/2, r: 6.01 },
  '7': { cx: 504 + 772.055/2, cy: 1170 + 211.104/2, r: -3.87 }
};

for (let i = 1; i <= 7; i++) {
  const data = skillReplacements[i.toString()];
  let replacement = `left: ${data.cx.toFixed(2)}px;\n  top: ${data.cy.toFixed(2)}px;\n  transform: translate(-50%, -50%)`;
  if (data.r !== 0) {
    replacement += ` rotate(${data.r}deg);`;
  } else {
    replacement += `;`;
  }
  
  // Find the block
  const regex = new RegExp(`(\\.dasktop-section-skill \\.skill-inner \\.skill-text-${i}\\s*\\{[^}]*\\})`);
  
  css = css.replace(regex, (match) => {
    // replace left, top, transform inside the block
    let newBlock = match;
    newBlock = newBlock.replace(/left:\s*[^;]+;/, '');
    newBlock = newBlock.replace(/top:\s*[^;]+;/, '');
    newBlock = newBlock.replace(/transform:\s*[^;]+;/, '');
    
    // insert replacement before closing brace
    return newBlock.replace(/\}/, `  ${replacement}\n}`);
  });
}

// 5. skill-text-7 has drop shadow
css = css.replace(/(\.dasktop-section-skill \.skill-inner \.skill-text-7\s*\{)/, '$1\n  box-shadow: 0px 4px 2px rgba(0,0,0,0.25);');

fs.writeFileSync(cssPath, css, 'utf8');
console.log('style.css fixed!');
