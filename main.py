from html import escape
def define_env(env):
    @env.macro
    def infobox(rows, photo=True):
        picture='<div class="codex-infobox__emblem model-photo">Model photograph</div>' if photo else ''
        facts=''.join(f'<div><dt>{escape(str(k))}</dt><dd>{escape(str(v))}</dd></div>' for k,v in rows)
        return f'<aside class="codex-infobox" aria-label="Quick facts">{picture}<dl class="codex-infobox__facts">{facts}</dl></aside>'
