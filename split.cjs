const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'style.css');
const css = fs.readFileSync(cssPath, 'utf-8');

const sections = [
    { prefix: 'HEADER', file: 'src/components/common/Header.css' },
    { prefix: 'HERO', file: 'src/components/Hero.css' },
    { prefix: 'ABOUT', file: 'src/components/About.css' },
    { prefix: 'SKILL', file: 'src/components/Skill.css' },
    { prefix: 'PROJECT', file: 'src/components/Project.css' },
    { prefix: 'TEAM PROJECT', file: 'src/components/TeamProject.css' },
    { prefix: 'UIUX', file: 'src/components/UIUX.css' },
    { prefix: 'CONTACT', file: 'src/components/common/Footer.css' }
];

function extractSections(text) {
    const parts = text.split(/\/\*\s*={10,}\s*\n\s*([A-Z\s]+)(?:[^\n]*)\n\s*={10,}\s*\*\//);
    const res = { BASE: parts[0] };
    for (let i = 1; i < parts.length; i += 2) {
        const secName = parts[i].trim();
        const secContent = parts[i + 1];
        
        let compName = null;
        for (const s of sections) {
            if (secName.startsWith(s.prefix)) {
                compName = s.file;
                break;
            }
        }
        if (!compName && secName.includes('CONTACT')) {
            compName = 'src/components/common/Footer.css';
        }
        
        if (compName) {
            if (!res[compName]) res[compName] = "";
            res[compName] += secContent;
        } else {
            res.BASE += secContent;
        }
    }
    return res;
}

const firstMedia = css.indexOf('@media');
const globalPart = firstMedia === -1 ? css : css.substring(0, firstMedia);
const mediaPart = firstMedia === -1 ? "" : css.substring(firstMedia);

const parsedGlobal = extractSections(globalPart);

const idx1024 = mediaPart.indexOf('@media (max-width: 1024px)');
const idx768 = mediaPart.indexOf('@media (max-width: 768px)');

let part1024 = "", part768 = "";
if (idx1024 !== -1 && idx768 !== -1) {
    part1024 = mediaPart.substring(idx1024, idx768);
    part768 = mediaPart.substring(idx768);
} else if (idx1024 !== -1) {
    part1024 = mediaPart.substring(idx1024);
} else if (idx768 !== -1) {
    part768 = mediaPart.substring(idx768);
}

function processMediaPart(mqText) {
    if (!mqText) return { prefix: "", parsed: {} };
    const start = mqText.indexOf('{') + 1;
    const end = mqText.lastIndexOf('}');
    const inner = mqText.substring(start, end);
    const prefix = mqText.substring(0, start);
    const parsed = extractSections(inner);
    return { prefix, parsed };
}

const mq1 = processMediaPart(part1024);
const mq2 = processMediaPart(part768);

const filesToWrite = {};
filesToWrite['src/index.css'] = parsedGlobal.BASE;

for (const s of sections) {
    const compFile = s.file;
    let content = (parsedGlobal[compFile] || '').trim() + '\n';
    
    if (mq1.parsed[compFile] && mq1.parsed[compFile].trim()) {
        content += `\n${mq1.prefix}\n${mq1.parsed[compFile]}\n}\n`;
    }
    if (mq2.parsed[compFile] && mq2.parsed[compFile].trim()) {
        content += `\n${mq2.prefix}\n${mq2.parsed[compFile]}\n}\n`;
    }
    filesToWrite[compFile] = content;
}

for (const [filePath, content] of Object.entries(filesToWrite)) {
    const fullPath = path.join(__dirname, filePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}

console.log("CSS Splitting done!");
