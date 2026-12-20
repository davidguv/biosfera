"""Build local, progressive game assets from the user-requested public texture packs.
Images are resized/compressed; luminance-derived relief is artistic, not elevation data.
"""
from PIL import Image,ImageOps,ImageFilter
from pathlib import Path
import json,hashlib
r=Path(__file__).resolve().parents[1];src=r/'assets/textures';out=r/'assets/planet-library';out.mkdir(parents=True,exist_ok=True)
specs={
 'earth':('8k_earth_daymap.jpg','earth'),'moon':('8k_moon.jpg','crater'),'mars':('8k_mars.jpg','mars'),
 'mercury':('2k_mercury.jpg','crater'),'venus':('2k_venus_atmosphere.jpg','venus'),'jupiter':('2k_jupiter.jpg','jupiter'),'saturn':('2k_saturn.jpg','saturn'),'uranus':('2k_uranus.jpg','uranus'),'neptune':('2k_neptune.jpg','neptune'),'sun':('2k_sun.jpg','sun'),'earth-clouds':('2k_earth_clouds.jpg','cloud'),
 **{f'terrestrial{i}':(f'Terrestrial{i}.png','rock') for i in range(1,5)},**{f'gas{i}':(f'Gaseous{i}.png','jupiter') for i in range(1,5)},
 **{n.lower():(n+'.png',t) for n,t in [('Alpine','earth'),('Savannah','earth'),('Swamp','earth'),('Tropical','earth'),('Icy','ice'),('Martian','mars'),('Venusian','venus'),('Volcanic','lava')]},**{f'cloud{i}':(f'Clouds{i}.png','cloud') for i in range(1,5)}}
manifest={}
for key,(filename,kind) in specs.items():
 p=src/filename
 if not p.exists():raise SystemExit('Missing source: '+str(p))
 im=Image.open(p).convert('RGBA');width=min(4096,im.width);height=im.height*width//im.width
 if kind=='cloud':
  alpha=im.getchannel('A')
  if alpha.getextrema()==(255,255):alpha=ImageOps.grayscale(im).point(lambda x:min(255,int(x*1.25)))
  im=Image.new('RGBA',im.size,(245,248,255,255));im.putalpha(alpha)
 source='Solar System Scope' if filename.startswith(('2k_','8k_')) else 'Textures for Planets'
 def save(image,name,lossless=False):
  image.save(out/name,'WEBP',quality=91,method=4,lossless=lossless)
 low=im.resize((512,256),Image.Resampling.LANCZOS);high=im.resize((width,height),Image.Resampling.LANCZOS)
 save(low,key+'-512.webp');save(high,f'{key}-{width}.webp')
 record={'key':key,'kind':kind,'width':width,'height':height,'source':source,'filename':filename,'low':key+'-512.webp','high':f'{key}-{width}.webp','sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
 if width>2048:
  name=f'{key}-2048.webp';save(im.resize((2048,1024),Image.Resampling.LANCZOS),name);record['medium']=name
 if kind not in ['cloud','sun']:
  for w in [512,min(2048,width)]:
   image=im.resize((w,w//2),Image.Resampling.LANCZOS).convert('RGB');lum=ImageOps.grayscale(image)
   red=lum.filter(ImageFilter.GaussianBlur(.4)).point(lambda x:96+x//4);green=Image.new('L',image.size,225);blue=Image.new('L',image.size,0)
   if kind in ['jupiter','saturn','uranus','neptune','venus']:red=Image.new('L',image.size,128)
   if kind=='ice':green=Image.new('L',image.size,160)
   if key=='earth':
    red=Image.new('L',image.size,128);spec=Image.open(src/'2k_earth_specular_map.tif').convert('L').resize(image.size,Image.Resampling.LANCZOS);green=spec.point(lambda x:int(230-x*.76))
   if kind=='lava':
    R,G,B=image.split();import PIL.ImageChops as ch
    blue=ch.subtract(R,G).point(lambda x:max(0,min(255,(x-30)*4)))
   packed=Image.merge('RGB',(red,green,blue));name=f'{key}-relief-{w}.webp';save(packed,name,True);record['reliefLow' if w==512 else 'reliefHigh']=name
  if key=='earth':
   for w in [512,2048]:
    normal=Image.open(src/'2k_earth_normal_map.tif').convert('RGB').resize((w,w//2),Image.Resampling.LANCZOS);name=f'earth-normal-{w}.webp';save(normal,name,True);record['normalLow' if w==512 else 'normalHigh']=name
 manifest[key]=record
 print(key,width,flush=True)
(r/'assets/texture-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
print('Total optimized MB:',round(sum(p.stat().st_size for p in out.glob('*.webp'))/1e6,2))
