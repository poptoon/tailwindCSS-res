const http = require('http');
const fs = require('fs');

const SESSION_ID = 'a52cde17-6066-425f-b4bd-51fc03996ef6';

function mcpCall(method, params, id) {
    return new Promise((resolve, reject) => {
        const body = JSON.stringify({ jsonrpc: '2.0', method, params, id });
        const opts = {
            hostname: '127.0.0.1', port: 3845, path: '/mcp', method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json, text/event-stream',
                'Content-Length': Buffer.byteLength(body),
                'mcp-session-id': SESSION_ID
            }
        };
        const req = http.request(opts, (res) => {
            let d = '';
            res.on('data', c => d += c);
            res.on('end', () => {
                const lines = d.split('\n');
                for (const l of lines) {
                    if (l.startsWith('data:')) {
                        try { resolve(JSON.parse(l.substring(5).trim())); return; } catch(e) {}
                    }
                }
                resolve(d);
            });
        });
        req.on('error', reject);
        req.write(body);
        req.end();
    });
}

async function main() {
    const fileKey = 'RVvctKKqPq0fFfRa9Ok1gS';

    console.log('=== SKILL (17:113) DESIGN CONTEXT ===');
    const skillResult = await mcpCall('tools/call', {
        name: 'get_design_context',
        arguments: {
            fileKey: fileKey,
            nodeId: '17:113'
        }
    }, 50);
    
    const skillText = skillResult.result ? skillResult.result.content.map(c => c.text).join('') : JSON.stringify(skillResult);
    fs.writeFileSync('figma_skill.txt', skillText);
    
    console.log('\n=== SKILL VARIABLE DEFS ===');
    const varResult = await mcpCall('tools/call', {
        name: 'get_variable_defs',
        arguments: {
            fileKey: fileKey,
            nodeId: '17:113'
        }
    }, 51);
    
    const varText = varResult.result ? varResult.result.content.map(c => c.text).join('') : JSON.stringify(varResult);
    fs.writeFileSync('figma_skill_vars.txt', varText);
    
    console.log('Successfully saved to figma_skill.txt and figma_skill_vars.txt');
    
    process.exit(0);
}

main().catch(e => { console.error(e); process.exit(1); });
