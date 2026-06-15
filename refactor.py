import re

with open('d:/Git.Hub/Estudio-Vibe/my-react-app/style.css', 'r', encoding='utf-8') as f:
    css = f.read()

# Parse old variables
var_pattern = re.compile(r'--([a-zA-Z0-9-]+):\s*([^;]+);')
old_vars = {}
root_match = re.search(r':root\s*\{([^}]+)\}', css)
if root_match:
    for match in var_pattern.finditer(root_match.group(1)):
        old_vars[match.group(1)] = match.group(2).strip()

new_root = """:root {
  --width-container: 1740px;
  --width-section: 1740px;
  --width-section-inner: 1200px;

  --color-bg: #000000;
  --color-main: #ff4b4b;
  --color-gray: #5d5d5d;
  --color-accent: #ffffff;
  --font-main: "Pretendard Variable";
  --font-title: "Montserrat";
}"""

# Replace root
css = re.sub(r':root\s*\{[^}]+\}', new_root, css)

# Mapping rules
color_map = {
    '--color-white': 'var(--color-accent)',
    '--color-black': 'var(--color-bg)',
    '--color-gray': 'var(--color-gray)',
    '--color-accent-sub': 'var(--color-main)',
    '--color-accent-bright': 'var(--color-main)',
    '--color-accent-main': 'var(--color-main)',
}

font_map = {
    '--font-family-martian-mono': 'var(--font-title)',
    '--font-family-montserrat': 'var(--font-title)',
    '--font-family-pretendard': 'var(--font-main)',
    '--font-family-pp-editorial-new': 'var(--font-title)',
}

width_map = {
    '--width-container': 'var(--width-container)',
    '--width-section': 'var(--width-section)',
    '--width-section-inner': 'var(--width-section-inner)',
    '--width-container-inner': 'var(--width-section-inner)', # or var(--width-container) based on logic
    '--width-header': 'var(--width-section)',
}

def replace_var(match):
    var_name = match.group(1)
    
    # Apply direct mappings
    if var_name in color_map:
        return color_map[var_name]
    if var_name in font_map:
        return font_map[var_name]
    if var_name in width_map:
        return width_map[var_name]
        
    # If not in mappings, it must be replaced by its literal value (except the new allowed variables)
    allowed_vars = [
        '--width-container', '--width-section', '--width-section-inner',
        '--color-bg', '--color-main', '--color-gray', '--color-accent',
        '--font-main', '--font-title'
    ]
    if var_name in allowed_vars:
        return f"var({var_name})"
        
    if var_name in old_vars:
        return old_vars[var_name]
        
    return f"var({var_name})"

# Replace var(--xxx)
css = re.sub(r'var\((--[a-zA-Z0-9-]+)\)', replace_var, css)

with open('d:/Git.Hub/Estudio-Vibe/my-react-app/style.css', 'w', encoding='utf-8') as f:
    f.write(css)

print("style.css refactored!")
