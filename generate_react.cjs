const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
const htmlContent = fs.readFileSync(htmlPath, 'utf-8');

// A simple converter to JSX: 
// replace class= with className=
// self-close img, br, hr, input
function toJSX(str) {
    let res = str.replace(/class="/g, 'className="');
    // regex for img
    res = res.replace(/<img([^>]*?)(?<!\/)>/g, '<img$1 />');
    res = res.replace(/<br([^>]*?)(?<!\/)>/g, '<br$1 />');
    res = res.replace(/<hr([^>]*?)(?<!\/)>/g, '<hr$1 />');
    res = res.replace(/<input([^>]*?)(?<!\/)>/g, '<input$1 />');
    return res;
}

// Function to extract a section by comment
// e.g. <!-- ===== HEADER : dasktop-header ===== --> ... <!-- ===== HERO
function extractHtmlSection(startTag, endTag) {
    const startIdx = htmlContent.indexOf(startTag);
    if (startIdx === -1) return "";
    let endIdx = htmlContent.length;
    if (endTag) {
        const potentialEnd = htmlContent.indexOf(endTag, startIdx + startTag.length);
        if (potentialEnd !== -1) {
            // Find the tag right before it
            endIdx = htmlContent.lastIndexOf('</', potentialEnd);
            if (endIdx < startIdx) endIdx = potentialEnd;
        }
    }
    
    // We actually just want the block that contains the section
    // Let's use a simpler approach: extract between startTag and next <!-- =====
    const nextTagIdx = htmlContent.indexOf('<!-- =====', startIdx + 10);
    let sectionHtml = "";
    if (nextTagIdx !== -1) {
        sectionHtml = htmlContent.substring(startIdx + startTag.length, nextTagIdx).trim();
    } else {
        // Last section
        const endBody = htmlContent.indexOf('</body>');
        if (endBody !== -1) {
            sectionHtml = htmlContent.substring(startIdx + startTag.length, endBody).trim();
        } else {
            sectionHtml = htmlContent.substring(startIdx + startTag.length).trim();
        }
    }
    
    // Some sections are wrapped in <div class="wrap ..."> which closes before CONTACT
    // So the last tag in UIUX might include the closing </div> of wrap.
    // Let's strip any trailing </div> that belong to wrap, not the section itself.
    // Actually, UIUX section tag is <section class="dasktop-section-uiux" ...>...</section>
    // So we can just extract from <section ...> to </section> or <header> to </header>
    const match = sectionHtml.match(/<(header|section)[\s\S]*?<\/\1>/);
    if (match) {
        return match[0];
    }
    return sectionHtml;
}

const sections = [
    { name: 'Header', tag: '<!-- ===== HEADER : dasktop-header ===== -->', isCommon: true, hasCss: true },
    { name: 'Hero', tag: '<!-- ===== HERO : dasktop-section-hero ===== -->', isCommon: false, hasCss: true },
    { name: 'About', tag: '<!-- ===== ABOUT : dasktop-section-about ===== -->', isCommon: false, hasCss: true },
    { name: 'Skill', tag: '<!-- ===== SKILL : dasktop-section-skill ===== -->', isCommon: false, hasCss: true },
    { name: 'Project', tag: '<!-- ===== PROJECT : dasktop-section-project ===== -->', isCommon: false, hasCss: true },
    { name: 'TeamProject', tag: '<!-- ===== TEAM PROJECT : dasktop-section-teamproject ===== -->', isCommon: false, hasCss: true },
    { name: 'UIUX', tag: '<!-- ===== UIUX : dasktop-section-uiux ===== -->', isCommon: false, hasCss: true },
    { name: 'Footer', tag: '<!-- ===== CONTACT : dasktop-section-contact ===== -->', isCommon: true, hasCss: true }
];

const filesToWrite = {};

for (const sec of sections) {
    let rawHtml = extractHtmlSection(sec.tag);
    let jsx = toJSX(rawHtml);
    
    let pathName = sec.isCommon ? `src/components/common/${sec.name}.jsx` : `src/components/${sec.name}.jsx`;
    let cssImport = sec.hasCss ? `\nimport './${sec.name}.css';\n` : '';
    
    let content = `import React from 'react';${cssImport}
const ${sec.name} = () => {
  return (
    ${jsx.split('\n').join('\n    ')}
  );
};

export default ${sec.name};
`;
    filesToWrite[pathName] = content;
}

// AppLayout.jsx
filesToWrite['src/components/layout/AppLayout.jsx'] = `import React from 'react';
import Header from '../common/Header';
import Footer from '../common/Footer';

const AppLayout = ({ children }) => {
  return (
    <>
      <Header />
      <main>
        {children}
      </main>
      <Footer />
    </>
  );
};

export default AppLayout;
`;

// Home.jsx
filesToWrite['src/pages/Home.jsx'] = `import React from 'react';
import Hero from '../components/Hero';
import About from '../components/About';
import Skill from '../components/Skill';
import Project from '../components/Project';
import TeamProject from '../components/TeamProject';
import UIUX from '../components/UIUX';

const Home = () => {
  return (
    <div className="wrap w-full max-w-[1920px] mx-auto overflow-hidden">
      <Hero />
      <About />
      <Skill />
      <Project />
      <TeamProject />
      <UIUX />
    </div>
  );
};

export default Home;
`;

// App.jsx
filesToWrite['src/App.jsx'] = `import React from 'react';
import AppLayout from './components/layout/AppLayout';
import Home from './pages/Home';

function App() {
  return (
    <AppLayout>
      <Home />
    </AppLayout>
  );
}

export default App;
`;

// main.jsx
filesToWrite['src/main.jsx'] = `import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
`;

for (const [filePath, content] of Object.entries(filesToWrite)) {
    const fullPath = path.join(__dirname, filePath);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content);
}

// Now rewrite index.html
const indexHtmlContent = `<!DOCTYPE html>
<html lang="ko">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="UI/UX Frontend Instructor - 실무 교육을 통해 기초부터 고품질 포트폴리오를 만드는 전문 인재를 양성합니다.">
  <title>UI/UX Frontend Instructor</title>

  <!-- Google Fonts: Montserrat, Inter -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="public/tailwind.css">
</head>

<body>
  <div id="root"></div>
  <script type="module" src="/src/main.jsx"></script>
</body>

</html>`;

fs.writeFileSync(htmlPath, indexHtmlContent);

console.log('React refactoring completed successfully.');
