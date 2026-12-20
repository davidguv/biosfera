// AU, Julian years, solar masses. Float64 throughout; no fast-math or host imports.
// Matches gravity.js: reciprocal forces, softening, adaptive step and Verlet.
typedef unsigned int u32;
#define CAPACITY 1024
#define EXPORT(name) __attribute__((export_name(name)))
static double state[CAPACITY*8]; // x,y,z,vx,vy,vz,mass,radius
static double acceleration[CAPACITY*3];
static u32 contacts[CAPACITY*(CAPACITY-1)],count;
static const double G=39.47841760435743;
static double maxd(double a,double b){return a>b?a:b;}
EXPORT("capacity") u32 capacity(void){return CAPACITY;}
EXPORT("state_ptr") u32 state_ptr(void){return (u32)state;}
EXPORT("acceleration_ptr") u32 acceleration_ptr(void){return (u32)acceleration;}
EXPORT("contacts_ptr") u32 contacts_ptr(void){return (u32)contacts;}
EXPORT("contact_count") u32 contact_count(void){return count;}
EXPORT("force") double force(u32 n){
 if(n>CAPACITY)__builtin_trap();
 for(u32 i=0;i<n*3;i++)acceleration[i]=0;
 double limit=.02;count=0;
 for(u32 i=0;i<n;i++)for(u32 j=i+1;j<n;j++){
  const double *p=state+i*8,*q=state+j*8;
  double dx=q[0]-p[0],dy=q[1]-p[1],dz=q[2]-p[2];
  double raw=dx*dx+dy*dy+dz*dz,d2=raw+1e-14,r=__builtin_sqrt(d2);
  double f=G/(d2*r),fp=f*p[6],fq=f*q[6];u32 ii=i*3,jj=j*3;
  acceleration[ii]+=dx*fq;acceleration[ii+1]+=dy*fq;acceleration[ii+2]+=dz*fq;
  acceleration[jj]-=dx*fp;acceleration[jj+1]-=dy*fp;acceleration[jj+2]-=dz*fp;
  double vx=q[3]-p[3],vy=q[4]-p[4],vz=q[5]-p[5],v2=vx*vx+vy*vy+vz*vz;
  double rr=maxd(r,1e-7),free_fall=.035*__builtin_sqrt(rr*rr*rr/(G*(p[6]+q[6])));
  double transit=.08*maxd(r,p[7]+q[7])/__builtin_sqrt(maxd(v2,1e-16));
  if(free_fall<limit)limit=free_fall;if(transit<limit)limit=transit;
  double radii=p[7]+q[7];if(raw<=radii*radii){contacts[count*2]=i;contacts[count*2+1]=j;count++;}
 }
 return maxd(1e-8,limit);
}
EXPORT("drift") void drift(u32 n,double h){
 if(n>CAPACITY)__builtin_trap();double half=h*.5;
 for(u32 i=0;i<n;i++){double *s=state+i*8,*a=acceleration+i*3;for(u32 k=0;k<3;k++){s[k+3]+=a[k]*half;s[k]+=s[k+3]*h;}}
}
EXPORT("kick") void kick(u32 n,double h){
 if(n>CAPACITY)__builtin_trap();double half=h*.5;
 for(u32 i=0;i<n;i++)for(u32 k=0;k<3;k++)state[i*8+k+3]+=acceleration[i*3+k]*half;
}
