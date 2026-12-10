from html import escape
def define_env(env):
    @env.macro
    def infobox(rows, photo=True, title=None, subtitle=None, image=None, image_alt=None):
        picture='<div class="codex-infobox__emblem model-photo">Model photograph</div>' if photo else ''
        if image:
            picture = f'<div class="codex-infobox__emblem"><img src="{escape(image, quote=True)}" alt="{escape(image_alt or "Heraldry", quote=True)}"></div>'
        facts=''.join(f'<div><dt>{escape(str(k))}</dt><dd>{escape(str(v))}</dd></div>' for k,v in rows)
        heading = f'<div class="codex-infobox__heading">{escape(title)}</div>' if title else ''
        subheading = f'<div class="codex-infobox__subheading">{escape(subtitle)}</div>' if subtitle else ''
        return f'<aside class="codex-infobox" aria-label="Quick facts">{heading}{subheading}{picture}<dl class="codex-infobox__facts">{facts}</dl></aside>'

    @env.macro
    def article_section(source, level=2, title=None, summary=False):
        """Reuse an army dossier as an article section, without duplicating its source."""
        import re
        import posixpath
        from pathlib import Path
        source = str(source)
        army = Path(env.variables['page'].file.src_path).parent
        file = Path('docs') / army / source
        text = file.read_text(encoding='utf-8')
        text = re.sub(r'^\{\{ infobox\(.*?\) \}\}\s*', '', text, flags=re.M)
        text = re.sub(r'<a id="[^"]+"></a>', '', text)
        if summary:
            text = re.split(r'^## ', text, maxsplit=1, flags=re.M)[0]
        def heading(match):
            depth = len(match[1])
            value = title if depth == 1 and title else match[2]
            return '#' * min(6, depth + level - 1) + ' ' + value
        text = re.sub(r'^(#{1,6}) (.+)$', heading, text, flags=re.M)
        def link(match):
            target = match[2]
            if target.startswith(('https:', 'http:', '#', 'mailto:', '/')):
                return match[0]
            path, mark, fragment = target.partition('#')
            new = posixpath.normpath(posixpath.join(posixpath.dirname(source), path))
            if match[1].startswith(('href=', 'src=')) and target.endswith('/'):
                new += '/'
            return match[1] + new + mark + fragment + match[3]
        # Raw HTML URL paths are relative to the original rendered page, not source file.
        def raw_link(match):
            value = match[2]
            if value.startswith(('https:', 'http:', '#', 'mailto:', '/')):
                return match[0]
            base = source.removesuffix('/index.md') if source.endswith('/index.md') else source.removesuffix('.md')
            new = posixpath.normpath(posixpath.join(base, value))
            return match[1] + new + ('/' if value.endswith('/') else '') + match[3]
        text = re.sub(r'(\]\()([^\s)]+)(\))', link, text)
        text = re.sub(r'((?:href|src)=["\'])([^"\']+)(["\'])', raw_link, text)
        return text.strip()
