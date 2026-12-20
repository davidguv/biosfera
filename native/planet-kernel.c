// Biosfera planet generator. Freestanding C -> WebAssembly; no WASI/host imports.
typedef unsigned int u32;typedef unsigned char u8;
#define PI 3.14159265358979323846f
static float P[64],plates[32*8],storms[16*6];static u32 seed,W,H,N,NH,CW,CH;
static float *height,*scratch,*feature,*cosX,*sinX,*latY,*latC,*ncosX,*nsinX,*nlatY,*nlatC,*ccosX,*csinX,*clatY,*clatC;
static u8 *color,*packed,*normal,*cloud;extern u8 __heap_base;
static float absf(float x){return __builtin_fabsf(x);}static float sqrtf_(float x){return __builtin_sqrtf(x);}static float minf(float a,float b){return a<b?a:b;}static float maxf(float a,float b){return a>b?a:b;}static float clamp(float x,float a,float b){return minf(b,maxf(a,x));}static float lerp(float a,float b,float t){return a+(b-a)*t;}static float smooth(float x){x=clamp(x,0,1);return x*x*(3-2*x);}static u8 byte(float x){return (u8)(clamp(x,0,1)*255+.5f);}
static u32 hash(u32 x){x^=x>>16;x*=0x7feb352d;x^=x>>15;x*=0x846ca68b;return x^(x>>16);}static float rnd(int x,int y,int z){return ((hash((u32)x*0x8da6b343u^(u32)y*0xd8163841u^(u32)z*0xcb1ab31fu^seed)>>8)*(1.f/8388607.5f))-1.f;}
static float noise(float x,float y,float z){int ix=(int)__builtin_floorf(x),iy=(int)__builtin_floorf(y),iz=(int)__builtin_floorf(z);float a=x-ix,b=y-iy,c=z-iz;a=a*a*a*(a*(a*6-15)+10);b=b*b*b*(b*(b*6-15)+10);c=c*c*c*(c*(c*6-15)+10);return lerp(lerp(lerp(rnd(ix,iy,iz),rnd(ix+1,iy,iz),a),lerp(rnd(ix,iy+1,iz),rnd(ix+1,iy+1,iz),a),b),lerp(lerp(rnd(ix,iy,iz+1),rnd(ix+1,iy,iz+1),a),lerp(rnd(ix,iy+1,iz+1),rnd(ix+1,iy+1,iz+1),a),b),c);}
static float fbm(float x,float y,float z,int oct){float sum=0,a=.5f;for(int i=0;i<oct;i++){sum+=a*noise(x,y,z);a*=.5f;x=x*2.07f+17.1f;y=y*2.07f-9.2f;z=z*2.07f+3.4f;}return sum;}
static u32 reserve(u32 *at,u32 bytes){u32 p=(*at+15u)&~15u;*at=p+bytes;return p;}
__attribute__((export_name("params_ptr"))) u32 params_ptr(){return (u32)P;}
__attribute__((export_name("plates_ptr"))) u32 plates_ptr(){return (u32)plates;}
__attribute__((export_name("storms_ptr"))) u32 storms_ptr(){return (u32)storms;}
__attribute__((export_name("init"))) int init(u32 s,u32 width){if(width<32||width>4096||width%2)return 0;seed=s;W=width;H=W/2;N=W>2048?2048:W;NH=N/2;CW=W>1024?1024:W;CH=CW/2;u32 at=(u32)&__heap_base;
 color=(u8*)reserve(&at,W*H*4);packed=(u8*)reserve(&at,N*NH*4);normal=(u8*)reserve(&at,N*NH*4);cloud=(u8*)reserve(&at,CW*CH*4);
 height=(float*)reserve(&at,N*NH*4);scratch=(float*)reserve(&at,N*NH*4);feature=(float*)reserve(&at,N*NH*4);
 cosX=(float*)reserve(&at,W*4);sinX=(float*)reserve(&at,W*4);latY=(float*)reserve(&at,H*4);latC=(float*)reserve(&at,H*4);
 ncosX=(float*)reserve(&at,N*4);nsinX=(float*)reserve(&at,N*4);nlatY=(float*)reserve(&at,NH*4);nlatC=(float*)reserve(&at,NH*4);
 ccosX=(float*)reserve(&at,CW*4);csinX=(float*)reserve(&at,CW*4);clatY=(float*)reserve(&at,CH*4);clatC=(float*)reserve(&at,CH*4);
 u32 pages=(at+65535u)/65536u,current=__builtin_wasm_memory_size(0);if(pages>current&&__builtin_wasm_memory_grow(0,pages-current)==(u32)-1)return 0;return at;}
__attribute__((export_name("ptr"))) u32 ptr(int i){switch(i){case 0:return(u32)color;case 1:return(u32)packed;case 2:return(u32)normal;case 3:return(u32)cloud;case 7:return(u32)cosX;case 8:return(u32)sinX;case 9:return(u32)latY;case 10:return(u32)latC;case 11:return(u32)ncosX;case 12:return(u32)nsinX;case 13:return(u32)nlatY;case 14:return(u32)nlatC;case 15:return(u32)ccosX;case 16:return(u32)csinX;case 17:return(u32)clatY;case 18:return(u32)clatC;case 19:return(u32)height;}return 0;}
static float sample(float *map,float u,float v){float fx=u*(N-1),fy=clamp(v,0,1)*(NH-1);int x=(int)fx,y=(int)fy,x1=(x+1)%N,y1=y+1<(int)NH?y+1:y;return lerp(lerp(map[y*N+x],map[y*N+x1],fx-x),lerp(map[y1*N+x],map[y1*N+x1],fx-x),fy-y);}
__attribute__((export_name("terrain_rows"))) void terrain_rows(int y0,int count){int family=(int)P[0],pc=(int)P[10];for(int y=y0;y<y0+count&&y<(int)NH;y++)for(u32 x=0;x<N;x++){float X=nlatC[y]*ncosX[x],Y=nlatY[y],Z=nlatC[y]*nsinX[x];u32 idx=y*N+x;if(family>=16){height[idx]=feature[idx]=0;continue;}
 float wx=X+P[2]*noise(X*1.6f+7,Y*1.6f,Z*1.6f),wy=Y+P[2]*noise(X*1.6f,Y*1.6f+17,Z*1.6f),wz=Z+P[2]*noise(X*1.6f,Y*1.6f,Z*1.6f-11);
 float nearest=-9,second=-9;int a=0,b=0;for(int i=0;i<pc;i++){float d=X*plates[i*8]+Y*plates[i*8+1]+Z*plates[i*8+2];if(d>nearest){second=nearest;b=a;nearest=d;a=i;}else if(d>second){second=d;b=i;}}
 float edge=clamp((nearest-second)*16,0,1),base=lerp(plates[b*8+3],plates[a*8+3],.5f+.5f*smooth(edge));
 float conv=(plates[a*8+4]-plates[b*8+4])*(plates[b*8]-plates[a*8])+(plates[a*8+5]-plates[b*8+5])*(plates[b*8+1]-plates[a*8+1])+(plates[a*8+6]-plates[b*8+6])*(plates[b*8+2]-plates[a*8+2]);
 float boundary=(1-edge)*(1-edge),uplift=boundary*clamp(conv,-1,1)*P[3],continents=fbm(wx*P[1],wy*P[1],wz*P[1],5),ridges=1-absf(fbm(wx*19,wy*19,wz*19,3)*1.8f);
 float h=base*.7f+continents*.65f+uplift+ridges*ridges*P[3]*(.1f+maxf(0,base))+.018f*noise(wx*87,wy*87,wz*87);
 float f=0;if(family==11||family==5){f=1-clamp(absf(noise(wx*12,wy*12,wz*12))/.045f,0,1);h-=f*.035f;}
 if(family==5||family==8||family==9)h=continents*.45f+uplift*.3f+ridges*.06f;
 height[idx]=h;feature[idx]=f;
 }}
__attribute__((export_name("erode_rows"))) void erode_rows(int y0,int count){float talus=.006f;for(int y=y0;y<y0+count&&y<(int)NH;y++)for(u32 x=0;x<N;x++){u32 i=y*N+x;float h=height[i],sum=0;int left=x?x-1:N-2,right=x+1<N?x+1:1,up=y?y-1:y,down=y+1<(int)NH?y+1:y;float d[4]={height[y*N+left]-h,height[y*N+right]-h,height[up*N+x]-h,height[down*N+x]-h};for(int k=0;k<4;k++)if(absf(d[k])>talus)sum+=(d[k]>0?1:-1)*(absf(d[k])-talus);scratch[i]=h+sum*.085f;}}
__attribute__((export_name("erode_commit"))) void erode_commit(){float *swap=height;height=scratch;scratch=swap;}
__attribute__((export_name("crater"))) void crater(float cx,float cy,float cz,float u,float v,float radius,float depth,float freshness){float coslat=maxf(.12f,sqrtf_(maxf(0,1-cy*cy)));int y0=(int)((v-radius/PI*1.4f)*NH),y1=(int)((v+radius/PI*1.4f)*NH)+1,x0=(int)((u-radius/(2*PI*coslat)*1.4f)*N),x1=(int)((u+radius/(2*PI*coslat)*1.4f)*N)+1;if(x1-x0>(int)N){x0=0;x1=N;}y0=y0<0?0:y0;y1=y1>(int)NH?NH:y1;
 for(int y=y0;y<y1;y++)for(int xx=x0;xx<x1;xx++){int x=(xx%(int)N+(int)N)%(int)N;float dot=nlatC[y]*ncosX[x]*cx+nlatY[y]*cy+nlatC[y]*nsinX[x]*cz,d=sqrtf_(maxf(0,2*(1-dot)))/radius;if(d>1.4f)continue;float rim=1/(1+(d-.93f)*(d-.93f)*240),bowl=d<.85f?-(1-d*d)*(1-d*d):0,peak=radius>.045f?.15f/(1+d*d*150):0;u32 idx=y*N+x;height[idx]+=depth*(bowl+rim*rim*rim*.48f+peak);feature[idx]=maxf(feature[idx],rim*freshness*.4f);}}
static float molten(float X,float Y,float Z,float h){int f=(int)P[0];if(f<13||f>15)return 0;float vein=1-clamp(absf(noise(X*11+noise(X*3,Y*3,Z*3)*.8f,Y*11,Z*11))/.055f,0,1);float pool=1-smooth((h-P[13])/.025f);return clamp(maxf(pool,vein*vein*(f==14?.55f:1)),0,1);}
__attribute__((export_name("material_rows"))) void material_rows(int y0,int count){for(int y=y0;y<y0+count&&y<(int)NH;y++)for(u32 x=0;x<N;x++){u32 i=y*N+x,k=i*4;float h=height[i],X=nlatC[y]*ncosX[x],Y=nlatY[y],Z=nlatC[y]*nsinX[x],wet=P[8]>0&&h<P[13],emission=molten(X,Y,Z,h);int l=x?x-1:N-2,r=x+1<N?x+1:1,up=y?y-1:y,down=y+1<(int)NH?y+1:y;
 float dx=(height[y*N+r]-height[y*N+l])*P[4]*N/(4*PI*maxf(.045f,nlatC[y])),dy=(height[down*N+x]-height[up*N+x])*P[4]*NH/(2*PI),len=sqrtf_(1+dx*dx+dy*dy);if(wet||P[0]>=16){dx=dy=0;len=1;}
 normal[k]=byte(.5f-dx/(2*len));normal[k+1]=byte(.5f-dy/(2*len));normal[k+2]=byte(.5f+.5f/len);normal[k+3]=255;
 packed[k]=byte(.5f+h*.35f);packed[k+1]=byte(wet?.17f:P[0]>=10&&P[0]<=12?.48f:clamp(P[15]+.08f*noise(X*40,Y*40,Z*40),.4f,1));packed[k+2]=byte(emission);packed[k+3]=255;
 }}
__attribute__((export_name("color_rows"))) void color_rows(int y0,int count){int family=(int)P[0];for(int y=y0;y<y0+count&&y<(int)H;y++)for(u32 x=0;x<W;x++){float u=(float)x/(W-1),v=(float)y/(H-1),X=latC[y]*cosX[x],Y=latY[y],Z=latC[y]*sinX[x],h=sample(height,u,v),f=sample(feature,u,v),fine=noise(X*151,Y*151,Z*151),rgb[3];
 if(family>=16){float wx=X,wy=Y,wz=Z,storm=0;for(int i=0;i<(int)P[11];i++){float *s=storms+i*6,d2=maxf(0,2*(1-X*s[0]-Y*s[1]-Z*s[2])),q=s[3]*s[3]/(s[3]*s[3]+d2);q=q*q;wx+=(s[1]*Z-s[2]*Y)*q*s[4]*2.7f;wy+=(s[2]*X-s[0]*Z)*q*s[4]*2.7f;wz+=(s[0]*Y-s[1]*X)*q*s[4]*2.7f;storm=maxf(storm,q*s[5]);}
 float shear=wy+.018f*fbm(wx*8,wy*8,wz*8,3),band=noise(.2f,shear*P[9],(seed%97)*.01f),filament=fbm(wx*14,wy*72,wz*14,3)+.2f*fbm(wx*55,wy*260,wz*55,2),t=clamp(.5f+band*.6f+filament*.26f+.02f*fine,0,1);for(int c=0;c<3;c++){rgb[c]=lerp(P[16+c]*.46f,P[24+c],smooth(t));rgb[c]=lerp(rgb[c],P[28+c],storm*.7f);}}
 else if(P[8]>0&&h<P[13]){float shelf=smooth(1-(P[13]-h)/.065f);for(int c=0;c<3;c++)rgb[c]=lerp(P[20+c],P[20+c]*2.1f+P[16+c]*.1f,shelf*.7f);}
 else {float altitude=maxf(0,h-P[13]),temp=P[6]-Y*Y*60-altitude*45,moisture=clamp(P[5]+fbm(X*3+9,Y*3,Z*3,3)*.6f-.3f/(1+(absf(Y)-.35f)*(absf(Y)-.35f)*100),0,1),mountain=smooth((h-.16f)*3),snow=smooth((273-temp)*.065f);
 for(int c=0;c<3;c++){float base=P[16+c]*(.87f+.13f*noise(X*37,Y*37,Z*37));if(P[8]>0)base=lerp(base,base*.65f+P[24+c]*.35f,1-moisture);rgb[c]=lerp(base,P[24+c],mountain*.75f);if(family<=4)rgb[c]=lerp(rgb[c],.89f+c*.012f,snow);if(family==5)rgb[c]=lerp(lerp(P[24+c],P[16+c],clamp(h+.45f,0,1)),P[28+c],f*.5f);if(family>=10&&family<=12)rgb[c]=lerp(lerp(P[16+c],.92f,clamp(h+.4f,0,1)),P[28+c],f*.75f);rgb[c]=rgb[c]*(1+fine*.065f)+f*.035f;}
 float emission=molten(X,Y,Z,h);if(emission>0)for(int c=0;c<3;c++)rgb[c]=lerp(rgb[c]*.35f,P[28+c],emission);
 }
 u32 k=(y*W+x)*4;color[k]=byte(rgb[0]);color[k+1]=byte(rgb[1]);color[k+2]=byte(rgb[2]);color[k+3]=255;
 }}
__attribute__((export_name("cloud_rows"))) void cloud_rows(int y0,int count){for(int y=y0;y<y0+count&&y<(int)CH;y++)for(u32 x=0;x<CW;x++){if(P[7]<=0){u32 k=(y*CW+x)*4;cloud[k]=cloud[k+1]=cloud[k+2]=255;cloud[k+3]=0;continue;}float X=clatC[y]*ccosX[x],Y=clatY[y],Z=clatC[y]*csinX[x],wind=.3f*noise(X*2,Y*2,Z*2),n=fbm(X*5+wind,Y*9,Z*5-wind,5),cover=smooth((n+(P[7]-.5f)*.7f)*5+.4f);u32 k=(y*CW+x)*4;cloud[k]=242;cloud[k+1]=246;cloud[k+2]=250;cloud[k+3]=P[7]>0?byte(cover*.85f):0;}}

__attribute__((export_name("stitch"))) void stitch(){for(u32 y=0;y<NH;y++){height[y*N+N-1]=height[y*N];feature[y*N+N-1]=feature[y*N];}}
