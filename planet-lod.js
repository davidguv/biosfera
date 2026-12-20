export const SPHERE_LEVELS=[[16,12],[48,32],[96,64],[192,128]];
export const sphereLOD=(pixels,heroRank=0)=>pixels>200&&heroRank<2?3:pixels>65?2:pixels>12?1:0;
export const silhouetteError=(pixels,segments)=>pixels*(1-Math.cos(Math.PI/segments));
