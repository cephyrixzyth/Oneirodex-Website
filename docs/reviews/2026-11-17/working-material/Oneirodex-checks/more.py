from pathlib import Path
from html import escape
import json, re
sha='28a7d715729affbc905f97d17c355edd302ffaa0'
base=f'https://github.com/cephyrixzyth/Oneirodex/blob/{sha}/'
def page(filename,title,body,script):
    Path('plan',filename).write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{title} · Oneirodex</title><link rel="stylesheet" href="guide.css"></head>
<body><header><a href="../">Oneirodex</a><a href="./">Setup planner</a></header>
<main><h1>{title}</h1>{body}</main><script src="{script}" defer></script></body></html>\n''')
changes=[
    ['1.2.1','Maintenance','The project removed its retired Flask request layer and updated its dependencies. Administrators continue to save manual identifications through the existing admin app.','121'],
    ['1.2.2','Operator tools','A fix lets the operator database tools find the application and installed PostgreSQL driver when run inside the image.','122'],
    ['1.2.3','Account recovery','An administrator with server access can reset a locked account when email recovery is unavailable.','123']]
def options(selected):
    return ''.join(f'<option value="{v}"'+(' selected' if selected==v else '')+f'>{v}</option>' for v in ('1.2.0','1.2.1','1.2.2','1.2.3'))
def article(record):
    v,label,summary,anchor=record
    return f'''<article data-version="{v}"><h3>{v} · {label}</h3><p>{summary}</p><a href="{base}CHANGELOG.md#{anchor}--2026-11-18">Read the {v} changelog</a></article>'''
page('releases.html','Compare Oneirodex releases',f'''<p>Review selected host and maintenance changes between two published versions.</p>
<form hidden><label>Starting release<select id="from">{options("1.2.0")}</select></label><label>Target release<select id="to">{options("1.2.3")}</select></label></form>
<section><h2 id="range" role="status">Changes from 1.2.0 to 1.2.3</h2>{''.join(article(record) for record in changes)}</section>
<footer><a href="{base}CHANGELOG.md">Full project changelog</a></footer>''','releases.js')
page('devices.html','Map your household devices',f'''<p>Choose where your library runs, where you browse, and how you intend to play. One computer can fill all three roles.</p>
<form hidden><label>Library host<select id="host"><option value="computer">My computer</option><option value="server">A separate home server</option></select></label>
<label>Browsing device<select id="browse"><option value="host">The host computer</option><option value="client">Another computer or phone</option><option value="tv">A television or lounge device</option></select></label>
<label>Play device<select id="play"><option value="browse">Browser on the browsing device</option><option value="host">Desktop companion on the host</option><option value="other">Companion on another computer</option><option value="catalog">Catalog only</option></select></label></form>
<section aria-live="polite"><article><h2>Library host</h2><p id="host-copy">Your computer runs the server and needs read access to the game folder you intend to scan.</p><a href="{base}docs/runbooks/install-native.md">Native installation</a> · <a href="{base}docs/runbooks/docker-compose-deploy.md">Docker Compose setup</a></article>
<article><h2>Browsing device</h2><p id="browse-copy">Open the member library on the host computer and inspect a title.</p><a href="{base}docs/user/library-and-systems.md">Library and systems guide</a></article>
<article><h2>Play device</h2><p id="play-copy">Inspect the title’s browser-play action, required core and BIOS on this installation.</p><a id="play-guide" href="{base}docs/user/browser-play.md">Browser play guide</a></article></section>
<footer><a href="./">Plan a first session</a></footer>''','devices.js')
