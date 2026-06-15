import os
import re

def process():
    css_file = 'd:/Git.Hub/Estudio-Vibe/my-react-app/style.css'
    html_file = 'd:/Git.Hub/Estudio-Vibe/my-react-app/index.html'
    
    with open(css_file, 'r', encoding='utf-8') as f:
        css = f.read()

    # Define sections
    # 1. Base (up to HEADER)
    base_idx = css.find('/* ============================================\n   HEADER')
    if base_idx == -1:
        base_idx = css.find('/* ============================================\n   HEADER')
    base_css = css[:base_idx]
    
    sections = [
        ('HEADER', 'Header'),
        ('HERO', 'Hero'),
        ('ABOUT', 'About'),
        ('SKILL', 'Skill'),
        ('PROJECT', 'Project'),
        ('TEAM PROJECT', 'TeamProject'),
        ('UIUX', 'UIUX'),
        ('CONTACT', 'Footer') # Note contact is mapped to Footer
    ]
    
    component_css = {s[1]: "" for s in sections}
    
    # We also have media queries.
    # The structure is: 
    # Global styles
    # @media (max-width: 1024px) { ... }
    # @media (max-width: 768px) { ... }
    
    # Let's write a simple parser to extract CSS rules
    # Actually, a regex that finds sections:
    
    def extract_sections(text, is_media_query=False, media_query_text=""):
        # Split by /* ==== ... ==== */
        parts = re.split(r'/\*\s*={10,}\s*\n\s*([A-Z\s]+)(?:[^\n]*)\n\s*={10,}\s*\*/', text)
        # parts[0] is before any section
        res = {'BASE': parts[0]}
        for i in range(1, len(parts), 2):
            sec_name = parts[i].strip()
            sec_content = parts[i+1]
            # Match sec_name to component
            comp_name = None
            for s in sections:
                if sec_name.startswith(s[0]):
                    comp_name = s[1]
                    break
            if not comp_name and 'CONTACT' in sec_name:
                comp_name = 'Footer'
                
            if comp_name:
                if comp_name not in res:
                    res[comp_name] = ""
                res[comp_name] += sec_content
            else:
                res['BASE'] += sec_content # default to base
        return res

    # The file has global scope, then media queries.
    # We can find top-level media queries:
    mq_pattern = re.compile(r'(@media\s*\([^\{]+\)\s*\{)(.*?)^\}', re.MULTILINE | re.DOTALL)
    
    # Wait, the media queries go to the end of the file. 
    # A simpler way is to find the indices of media queries.
    mqs = []
    for match in mq_pattern.finditer(css):
        # This regex might fail if there are nested braces inside the media query.
        pass

    # Let's use a simpler approach. We know the file structure:
    # 1. Global styles (includes sections)
    # 2. /* MERGED FROM responsive.css */ or just @media (max-width: 1024px) {
    
    # Find the first @media
    first_media = css.find('@media')
    if first_media == -1:
        first_media = len(css)
        
    global_part = css[:first_media]
    media_part = css[first_media:]
    
    parsed_global = extract_sections(global_part)
    
    # For media queries, we can split them by @media
    media_blocks = re.split(r'(@media\s*[^{]+\{)', media_part)
    # media_blocks[0] is empty or whitespace
    # media_blocks[1] is '@media (max-width: 1024px) {'
    # media_blocks[2] is the content, BUT we need to handle the closing brace.
    # The closing brace for media query is the last brace.
    
    media_results = []
    
    # Since we only have two media queries, we can just split them manually:
    idx_1024 = media_part.find('@media (max-width: 1024px)')
    idx_768 = media_part.find('@media (max-width: 768px)')
    
    part_1024 = media_part[idx_1024:idx_768]
    part_768 = media_part[idx_768:]
    
    def process_media_part(mq_text):
        # remove the wrapper: "@media (...) {" and the last "}"
        start = mq_text.find('{') + 1
        end = mq_text.rfind('}')
        inner = mq_text[start:end]
        prefix = mq_text[:start]
        parsed = extract_sections(inner)
        return prefix, parsed
        
    mq1_prefix, mq1_parsed = process_media_part(part_1024) if idx_1024 != -1 else ("", {})
    mq2_prefix, mq2_parsed = process_media_part(part_768) if idx_768 != -1 else ("", {})
    
    # Now combine them into files
    out_dir = 'd:/Git.Hub/Estudio-Vibe/my-react-app/src/components'
    
    files_to_write = {}
    files_to_write['src/index.css'] = parsed_global.get('BASE', '')
    
    for comp in component_css.keys():
        content = parsed_global.get(comp, '').strip() + "\n"
        
        # Add mq1
        if comp in mq1_parsed and mq1_parsed[comp].strip():
            content += f"\n{mq1_prefix}\n{mq1_parsed[comp]}\n}}\n"
            
        # Add mq2
        if comp in mq2_parsed and mq2_parsed[comp].strip():
            content += f"\n{mq2_prefix}\n{mq2_parsed[comp]}\n}}\n"
            
        # determine folder
        if comp in ['Header', 'Footer']:
            path = f'src/components/common/{comp}.css'
        else:
            path = f'src/components/{comp}.css'
            
        files_to_write[path] = content

    for p, c in files_to_write.items():
        full_p = f'd:/Git.Hub/Estudio-Vibe/my-react-app/{p}'
        os.makedirs(os.path.dirname(full_p), exist_ok=True)
        with open(full_p, 'w', encoding='utf-8') as f:
            f.write(c)
            
    print("CSS Splitting done!")

if __name__ == '__main__':
    process()
