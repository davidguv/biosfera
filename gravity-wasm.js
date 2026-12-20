// Narrow boundary: pack once per job, keep substeps in linear memory, unpack at
// contacts/end only. Each worker owns one instance; never run it concurrently.
export async function createGravityKernel(bytes){
 const {instance,module}=await WebAssembly.instantiate(bytes,{}),k=instance.exports;
 const keys=['x','y','z','vx','vy','vz'],capacity=k.capacity();
 const state=new Float64Array(k.memory.buffer,k.state_ptr(),capacity*8);
 const acceleration=new Float64Array(k.memory.buffer,k.acceleration_ptr(),capacity*3);
 const pairs=new Uint32Array(k.memory.buffer,k.contacts_ptr(),capacity*(capacity-1));
 return {backend:'wasm',precision:'float64',capacity,bytes:k.memory.buffer.byteLength,imports:WebAssembly.Module.imports(module),
  load(items){
   if(items.length>capacity)throw new RangeError(`La física WASM admite hasta ${capacity} cuerpos.`);
   for(let i=0;i<items.length;i++){
    const item=items[i],offset=i*8;
    for(let j=0;j<6;j++){const v=item.s[keys[j]];if(!Number.isFinite(v))throw Error('Estado físico no finito');state[offset+j]=v;}
    if(!Number.isFinite(item.m)||item.m<0||!Number.isFinite(item.r)||item.r<0)throw Error('Masa o radio no válido');
    state[offset+6]=item.m;state[offset+7]=item.r;
   }
  },
  store(items){for(let i=0;i<items.length;i++)for(let j=0;j<6;j++)items[i].s[keys[j]]=state[i*8+j];},
  force(n){const limit=k.force(n),contacts=[];for(let i=0;i<k.contact_count();i++)contacts.push([pairs[i*2],pairs[i*2+1]]);return {limit,contacts};},
  drift:(n,h)=>k.drift(n,h),kick:(n,h)=>k.kick(n,h),
  accelerations(n){return Array.from({length:n},(_,i)=>Array.from(acceleration.subarray(i*3,i*3+3)));}
 };
}
