// RGBA/UnsignedByte uploads need four bytes per texel, including placeholders.
export function assertRGBABytes(data,width,height){
 if(!(data instanceof Uint8Array)||!Number.isInteger(width)||!Number.isInteger(height)||width<1||height<1||data.byteLength!==width*height*4)throw new RangeError(`Invalid RGBA texture buffer: ${data?.byteLength} bytes for ${width}x${height}`);
 return data;
}
export const FLAT_NORMAL_RGBA=new Uint8Array([128,128,255,255]);
