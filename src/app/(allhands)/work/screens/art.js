// Seeded screen-print grain and interpolated value noise for the studio artwork.
let seed = 9173
function random(){return (seed = Math.imul(1664525,seed)+1013904223 >>> 0) / 4294967296}
const table = Float32Array.from({length:65536}, random)
function mix(a,b,x){return a+(b-a)*x}
function noise(x,y) {
  const tx=Math.floor(x), ty=Math.floor(y), a=x-tx, b=y-ty
  const i=tx+ty*256,u=a*a*(3-2*a),v=b*b*(3-2*b)
  return mix(mix(table[i&65535],table[(i+1)&65535],u),mix(table[(i+256)&65535],table[(i+257)&65535],u),v)
}
function texture(x,y,octaves=6){
  let t=0,w=.53
  for(let n=0;n<octaves;n++){
    t+=noise(x,y)*w
    w*=.49
    const a=1.77*x-1.11*y
    y=1.11*x+1.77*y;x=a
  }
  return t
}
function paper(factor=.12) {
  const c=document.createElement('canvas'), ctx=c.getContext('2d')
  c.width=1300;c.height=929;c.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:90;mix-blend-mode:multiply;opacity:'+factor
  const image=ctx.createImageData(1300,929)
  for(let i=0;i<image.data.length;i+=4){
    image.data[i]=image.data[i+1]=image.data[i+2]=Math.floor(random()*256)
    image.data[i+3]=255
  }
  ctx.putImageData(image,0,0)
  document.body.appendChild(c)
}
