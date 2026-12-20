// Static artistic celestial environment. Spherical noise, no skybox seams.
typedef unsigned int u32;
#define W 2048
#define H 1024
#define EX(n) __attribute__((export_name(n)))
static unsigned char pixels[W*H*4];static float angles[W*2+H*2];
static float galaxies[5][12];
static float absf(float x){return __builtin_fabsf(x);}static float maxf(float a,float b){return a>b?a:b;}static float clamp(float x){return x<0?0:x>1?1:x;}static float lerp(float a,float b,float t){return a+(b-a)*t;}
static u32 hash(u32 x){x^=x>>16;x*=0x7feb352du;x^=x>>15;x*=0x846ca68bu;return x^(x>>16);}
static float rnd(int x,int y,int z){return ((hash((u32)x*0x8da6b343u^(u32)y*0xd8163841u^(u32)z*0xcb1ab31fu^1297109u)>>8)/8388607.5f)-1;}
static float noise(float x,float y,float z){int X=(int)__builtin_floorf(x),Y=(int)__builtin_floorf(y),Z=(int)__builtin_floorf(z);float a=x-X,b=y-Y,c=z-Z;a=a*a*(3-2*a);b=b*b*(3-2*b);c=c*c*(3-2*c);return lerp(lerp(lerp(rnd(X,Y,Z),rnd(X+1,Y,Z),a),lerp(rnd(X,Y+1,Z),rnd(X+1,Y+1,Z),a),b),lerp(lerp(rnd(X,Y,Z+1),rnd(X+1,Y,Z+1),a),lerp(rnd(X,Y+1,Z+1),rnd(X+1,Y+1,Z+1),a),b),c);}
static float fbm(float x,float y,float z){float sum=0,a=.5f;for(int i=0;i<4;i++){sum+=a*noise(x,y,z);a*=.5f;x=x*2.03f+7.1f;y=y*2.03f-4.9f;z=z*2.03f+3.4f;}return sum;}
EX("pixels_ptr") u32 pixels_ptr(){return(u32)pixels;}EX("angles_ptr") u32 angles_ptr(){return(u32)angles;}
EX("setup") void setup(){float c[5][5]={{-.28f,-.38f,-.88f,.032f,.009f},{.22f,-.36f,-.907f,.026f,.008f},{-.8f,.4f,.4f,.04f,.008f},{.3f,.72f,.4f,.021f,.014f},{.75f,.35f,.55f,.03f,.008f}};
 for(int i=0;i<5;i++){float *g=galaxies[i],r=__builtin_sqrtf(c[i][0]*c[i][0]+c[i][1]*c[i][1]+c[i][2]*c[i][2]);for(int j=0;j<3;j++)g[j]=c[i][j]/r;float q=__builtin_sqrtf(g[0]*g[0]+g[2]*g[2]);g[3]=g[2]/q;g[4]=0;g[5]=-g[0]/q;g[6]=g[1]*g[5];g[7]=g[2]*g[3]-g[0]*g[5];g[8]=-g[1]*g[3];g[9]=c[i][3];g[10]=c[i][4];}
}
EX("rows") void rows(int first,int count){for(int y=first;y<first+count&&y<H;y++)for(int x=0;x<W;x++){
 float X=angles[W*2+y]*angles[x],Y=angles[W*2+H+y],Z=angles[W*2+y]*angles[W+x];
 float wx=X+.28f*noise(X*2+7,Y*2,Z*2),wy=Y+.28f*noise(X*2,Y*2+11,Z*2),wz=Z+.28f*noise(X*2,Y*2,Z*2-5);
 float band=clamp(1-absf(X*.35f+Y*.8f-Z*.47f)/.46f);band*=band;
 float cloud=clamp((fbm(wx*4,wy*4,wz*4)+.32f)*1.5f)*band;
 float filament=clamp(.45f-absf(fbm(wx*8+9,wy*8,wz*8)))*cloud;
 float tint=noise(X*3-6,Y*3,Z*3),dust=clamp((noise(wx*10,wy*10,wz*10)+.1f)*2)*cloud;
 float r=7+cloud*(tint>0?24:11)+filament*14-dust*6,g=12+cloud*20+filament*13-dust*7,b=23+cloud*(tint>0?31:38)+filament*19-dust*9;
 for(int i=0;i<5;i++){float *q=galaxies[i],d=X*q[0]+Y*q[1]+Z*q[2];if(d<.992f)continue;float u=(X*q[3]+Y*q[4]+Z*q[5])/d,v=(X*q[6]+Y*q[7]+Z*q[8])/d,xx=(u*.9f-v*.43589f)/q[9],yy=(u*.43589f+v*.9f)/q[10],s=xx*xx+yy*yy,den=1+s*2,disk=1/(den*den),core=1/(1+s*45);core=core*core;float lane=1-.4f/(1+yy*yy*80);r+=(disk*18*lane+core*42);g+=(disk*19*lane+core*39);b+=(disk*24*lane+core*35);}
 int k=(y*W+x)*4;pixels[k]=(unsigned char)maxf(0,r);pixels[k+1]=(unsigned char)maxf(0,g);pixels[k+2]=(unsigned char)maxf(0,b);pixels[k+3]=255;
}}
