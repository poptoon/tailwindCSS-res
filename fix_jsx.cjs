const fs = require('fs');
const path = require('path');

function fixCommentsInDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            fixCommentsInDir(fullPath);
        } else if (fullPath.endsWith('.jsx')) {
            let content = fs.readFileSync(fullPath, 'utf-8');
            content = content.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
            // Also fix styles: style="width: 100%" -> style={{width: '100%'}} 
            // Wait, there are no inline styles in the original HTML!
            // But let's check just in case. The original HTML only has style="" if any.
            fs.writeFileSync(fullPath, content);
        }
    }
}

fixCommentsInDir(path.join(__dirname, 'src', 'components'));
console.log('Fixed JSX comments');
