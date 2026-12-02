// Greyscale hillshade (SR_HR only), one fixed global strength, multiplied over flat region-like fills, clipped.
import sharp from 'sharp'; import { readFileSync } from 'node:fs';
const ROOT='/Users/nskurat/ai/geoguessr-trainer'; const R=Math.PI/180;
const TIF=`${ROOT}/.cache/ne-raster/SR_HR.tif`; const m=await sharp(TIF,{limitInputPixels:false}).metadata();
const SW=m.width, SH=m.height; const FLAT=Number(process.argv[2]??200), G=Number(process.argv[3]??1.3);
const pal=['#cfe0f5','#f6dcc0','#d9ecd0','#eadcf3','#f3efc4','#d7e9ef'];
const tiles=[];
for (const c of ['peru','germany','poland','guatemala']) {
  const o=JSON.parse(readFileSync(`${ROOT}/trainer-app/src/data/${c}/outline.json`,'utf8'));
  const [, , W, H]=o.viewBox.split(' ').map(Number); const [[a,,cc],[,e,f]]=o.affine; const cr=Math.cos(o.refLat*R);
  const un=(x,y)=>{const lon=(x-cc)/a/cr, py=(y-f)/e; return [(2*Math.atan(Math.exp(py*R))-Math.PI/2)/R, lon];};
  const col=l=>((l+180)/360)*SW-.5, row=l=>((90-l)/180)*SH-.5;
  const [lt,ll]=un(0,0),[lb,lr]=un(W,H); const left=Math.floor(col(ll))-2, top=Math.floor(row(lt))-2;
  const w=Math.ceil(col(lr))+3-left, h=Math.ceil(row(lb))+3-top;
  const src=await sharp(TIF,{limitInputPixels:false}).extract({left,top,width:w,height:h}).extractChannel(0).raw().toBuffer();
  const K=2, OW=W*K|0, OH=H*K|0; const out=Buffer.alloc(OW*OH*2); // grey+alpha: dark where shaded, light where lit
  for(let j=0;j<OH;j++)for(let i=0;i<OW;i++){const [lat,lon]=un((i+.5)/K,(j+.5)/K);const sx=col(lon)-left, sy=row(lat)-top;
    const x0=Math.floor(sx),y0=Math.floor(sy),fx=sx-x0,fy=sy-y0,q=(y,x)=>src[y*w+x];
    const v=(q(y0,x0)*(1-fx)+q(y0,x0+1)*fx)*(1-fy)+(q(y0+1,x0)*(1-fx)+q(y0+1,x0+1)*fx)*fy;
    const fac=Math.min(1.25,Math.pow(v/FLAT,G)); const p=(j*OW+i)*2;
    if(fac<1){out[p]=0;out[p+1]=Math.round((1-fac)*255);} else {out[p]=255;out[p+1]=Math.round((fac-1)*4*255*0.5);} }
  const png=await sharp(out,{raw:{width:OW,height:OH,channels:2}}).png().toBuffer();
  const webp=await sharp(out,{raw:{width:OW,height:OH,channels:2}}).webp({quality:70}).toBuffer();
  const fills=o.locations.map((l,k)=>`<path d="${l.path}" fill="${pal[k%pal.length]}" stroke="#fff" stroke-width=".6"/>`).join('');
  const paths=o.locations.map(l=>l.path).join(' ');
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W*2}" height="${H*2}" viewBox="0 0 ${W} ${H}"><defs><clipPath id="cl"><path d="${paths}"/></clipPath></defs><rect width="${W}" height="${H}" fill="#dce6f3"/>${fills}<image clip-path="url(#cl)" href="data:image/png;base64,${png.toString('base64')}" width="${W}" height="${H}" preserveAspectRatio="none"/><path d="${paths}" fill="none" stroke="#1d2a47" stroke-width=".9"/></svg>`;
  const b=await sharp(Buffer.from(svg)).resize({height:640}).png().toBuffer({resolveWithObject:true}); tiles.push(b);
  console.log(c,'webp(grey+alpha)',(webp.length/1024).toFixed(1),'KB');
}
let x=0;const comp=[];for(const t of tiles){comp.push({input:t.data,left:x,top:0});x+=t.info.width+10;}
await sharp({create:{width:x,height:640,channels:3,background:'#888'}}).composite(comp).jpeg({quality:72}).toFile(`${ROOT}/docs/spikes/landscape/relief-only.jpg`);
