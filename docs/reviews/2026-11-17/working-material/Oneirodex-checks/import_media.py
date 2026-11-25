import json, math, subprocess, hashlib, pathlib, shutil
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
site=Path.cwd()
repo='/Users/crovira/Developer/Oneirodex-work/Oneirodex'
sha='28a7d715729affbc905f97d17c355edd302ffaa0'
temp=Path('/tmp/oneirodex-website-review.20261118/real-media')
temp.mkdir(exist_ok=True)
captions=site/'assets/captions'
captions.mkdir(exist_ok=True)
def read(path):
    return subprocess.check_output(['git','-C',repo,'show',f'{sha}:{path}'])
def media(clip):
    path='docs/media/video/howto/'
    video=read(path+clip['file']); local=temp/clip['file']; local.write_bytes(video)
    duration=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',local]))
    vtt=read(path+clip['vtt'])
    (captions/clip['vtt']).write_bytes(vtt)
    cues=vtt.decode().count('-->')
    poster=read(path+clip['poster']); (site/'assets/posters'/f"poster-{clip['name']}.png").write_bytes(poster)
    assert read(clip['guide']) and cues and duration>0 and clip['transcript']
    clip['seconds']=math.floor(duration+0.5)
    return {'id':clip['name'],'movie':clip['file'],'duration':duration,'menuSeconds':clip['seconds'],'captionCues':cues,'guide':clip['guide'],'movieSha256':hashlib.sha256(video).hexdigest()}
manifest=json.loads((site/'assets/videos.json').read_text())
with ThreadPoolExecutor(max_workers=3) as pool: evidence=list(pool.map(media,manifest))
(site/'assets/videos.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(site.parent/'verification/media-release.json').write_text(json.dumps({'productRevision':sha,'tag':'v1.2.3','mediaBase':'docs/media/video/howto/','rounding':'nearest second','clips':evidence},indent=2)+'\n')
