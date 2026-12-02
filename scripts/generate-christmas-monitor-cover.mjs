import sharp from 'sharp';
import fs from 'node:fs';
const out='public/images/articles/best-launch-monitors-christmas-gift-husband';
const ids=['skytrak-st-max','mevo-gen2','rapsodo-mlm2pro','swing-caddie-sc4-pro-launch-monitor','blue-tees-rainmaker','garmin-r10'];
const products=JSON.parse(fs.readFileSync('src/data/products.json'));
const layers=[];
for(let i=0;i<ids.length;i++){
 const product=products.find(p=>p.id===ids[i]);
 const input=await sharp(`public${product.image}`).extract({left:650,top:0,width:550,height:800}).resize(210,162,{fit:'cover'}).toBuffer();
 layers.push({input,left:718+(i%2)*228,top:45+Math.floor(i/2)*180});
}
const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><style>text{font-family:DejaVu Sans,sans-serif;font-weight:700}</style><rect x="48" y="45" width="605" height="5" fill="#c7ff35"/><text x="48" y="95" fill="#c7ff35" font-size="20" letter-spacing="3">BREAK 90 GOLF / CHRISTMAS 2026</text><g fill="white" font-size="67"><text x="43" y="198">TOP 6 GOLF</text><text x="43" y="278">LAUNCH</text><text x="43" y="358">MONITORS</text></g><text x="48" y="420" fill="#c7ff35" font-size="29">FOR YOUR HUSBAND</text><g fill="#d4ded4" font-size="22" font-weight="400"><text x="48" y="480">Six gift ideas. Real space checks.</text><text x="48" y="516">A little help decoding his wish list.</text></g><text x="48" y="588" fill="#c7ff35" font-size="17" letter-spacing="2">BREAKINGNINETYGOLF.COM</text></svg>`);
layers.push({input:svg,left:0,top:0});
const image=await sharp({create:{width:1200,height:630,channels:3,background:'#102319'}}).composite(layers).png().toBuffer();
await sharp(image).toFile(out+'.png');await sharp(image).webp({quality:88}).toFile(out+'.webp');await sharp(image).resize(600,315).webp({quality:85}).toFile(out+'-600.webp');
