import urllib.request,zipfile,io,json,hashlib
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
root=Path(__file__).resolve().parents[1]
folder=root/'assets/textures';folder.mkdir(exist_ok=True,parents=True)
headers={'User-Agent':'Mozilla/5.0','Referer':'https://www.solarsystemscope.com/textures/'}
names=['2k_mercury.jpg','2k_venus_atmosphere.jpg','2k_jupiter.jpg','2k_saturn.jpg','2k_uranus.jpg','2k_neptune.jpg','2k_sun.jpg','2k_earth_clouds.jpg','2k_earth_normal_map.tif','2k_earth_specular_map.tif','8k_earth_daymap.jpg','2k_earth_daymap.jpg','2k_moon.jpg','2k_mars.jpg','8k_moon.jpg','8k_mars.jpg']
def fetch(name):
 p=folder/name
 if p.exists():return name,p.stat().st_size
 url='https://www.solarsystemscope.com/textures/download/'+name
 try:
  data=urllib.request.urlopen(urllib.request.Request(url,headers=headers),timeout=30).read()
  if data[:2] not in [b'\xff\xd8',b'II',b'MM']:return name,'unexpected image type'
  p.write_bytes(data);return name,len(data)
 except Exception as e:return name,str(e)
with ThreadPoolExecutor(max_workers=4) as pool:
 for result in pool.map(fetch,names):print(result,flush=True)
packs=root/'assets/source-packs';packs.mkdir(parents=True,exist_ok=True)
for name in ['TerrestrialWorldsPack','GasGiantPack','HabitableWorldsPack','InhospitableWorldsPack','CloudsPack']:
 p=packs/(name+'.zip')
 if not p.exists():p.write_bytes(urllib.request.urlopen('https://www.texturesforplanets.com/downloads/texturepacks/TexturesForPlanets-'+name+'.zip',timeout=40).read())
for p in packs.glob('*.zip'):
 z=zipfile.ZipFile(p)
 for name in z.namelist():
  if name.lower().endswith('.png') and '/' not in name:(folder/name).write_bytes(z.read(name))
