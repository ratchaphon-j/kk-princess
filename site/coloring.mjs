import {coloringImage} from './art.mjs?v=3.4';
export const palette=[
 ['แดง','#ed4048'],['ชมพูเข้ม','#dc458a'],['ชมพูอ่อน','#f4a8c9'],['ส้ม','#f48a36'],['เหลือง','#f7d54b'],['ทอง','#dca32e'],['เขียวอ่อน','#a4d65e'],['เขียว','#46a96a'],['เขียวเข้ม','#20776b'],['ฟ้า','#68c9eb'],['น้ำเงิน','#3979d7'],['กรมท่า','#253b80'],['ม่วง','#9164d1'],['ลาเวนเดอร์','#c2a1ed'],['น้ำตาล','#985d3a'],['ครีม','#f4e2b6'],['พีช','#f5b997'],['แทน','#c78f66'],['เทา','#9ba5b5'],['ดำ','#292735'],['ขาว','#ffffff'],['มิ้นต์','#8be0bd'],['ฟ้าพาสเทล','#b2d7fc'],['ม่วงชมพู','#e5b0e9']
];
export function flood(pixels,barrier,w,h,x,y,rgb){
 if(x<0||y<0||x>=w||y>=h)return 0;const first=y*w+x;if(barrier[first])return 0;
 const seen=new Uint8Array(w*h),q=new Int32Array(w*h);let head=0,tail=0;q[tail++]=first;seen[first]=1;
 const put=i=>{if(!seen[i]&&!barrier[i]){seen[i]=1;q[tail++]=i}};
 while(head<tail){const p=q[head++],k=p*4;pixels[k]=rgb[0];pixels[k+1]=rgb[1];pixels[k+2]=rgb[2];pixels[k+3]=255;const xx=p%w,yy=(p/w)|0;if(xx>0)put(p-1);if(xx<w-1)put(p+1);if(yy>0)put(p-w);if(yy<h-1)put(p+w)}
 return tail;
}
export function mountColoring(host,characters,selected,{onSave=()=>{},say=()=>{}}={}){
 host.className='color-studio';host.replaceChildren();
 const make=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e};
 const btn=(label,fn,cls='color-action')=>{const b=make('button',cls);b.type='button';b.textContent=label;b.onclick=fn;return b};
 const tools=make('div','color-tools'),picker=make('select','color-picker');picker.setAttribute('aria-label','เลือกภาพระบายสี');
 characters.forEach(c=>{const opt=make('option');opt.value=String(c.id);opt.textContent=c.name;picker.append(opt)});picker.value=String(selected);
 const title=make('label');title.textContent='เลือกภาพเจ้าหญิง 16 แบบ';title.append(picker);tools.append(title);
 const stack=make('div','paint-stack'),canvas=make('canvas','paint-canvas'),ink=make('canvas','paint-ink');for(const el of [canvas,ink]){el.width=640;el.height=500;stack.append(el)}canvas.setAttribute('aria-label','พื้นที่ระบายสี');canvas.tabIndex=0;
 const ctx=canvas.getContext('2d',{willReadFrequently:true}),ix=ink.getContext('2d',{willReadFrequently:true});let mask,ready=false,generation=0,history=[],paint='#ed4048',mode='fill',drawing=false,last;
 function remember(){history.push(ctx.getImageData(0,0,640,500));if(history.length>20)history.shift();undo.disabled=false}
 function white(){ctx.fillStyle='#fff';ctx.fillRect(0,0,640,500)}
 function load(id){ready=false;say('กำลังเปิดภาพระบายสี');canvas.dataset.ready='false';history=[];undo.disabled=true;white();ix.clearRect(0,0,640,500);const n=++generation,img=new Image();img.onload=()=>{if(n!==generation||!host.contains(canvas))return;ix.drawImage(img,0,0,640,500);const line=ix.getImageData(0,0,640,500);mask=new Uint8Array(640*500);for(let p=0;p<mask.length;p++){const k=p*4,v=line.data[k];mask[p]=v<180?1:0;line.data[k]=line.data[k+1]=line.data[k+2]=30;line.data[k+3]=255-v}ix.putImageData(line,0,0);ready=true;canvas.dataset.ready='true';say('เลือกสีแล้วแตะบนรูปได้เลย')};img.onerror=()=>say('เปิดภาพไม่ได้ ลองเลือกใหม่');img.src=coloringImage(id)}
 picker.onchange=()=>load(Number(picker.value));
 const colors=make('div','color-palette');colors.setAttribute('aria-label','จานสี 24 สี');
 palette.forEach(([name,value],i)=>{const b=btn('',()=>{paint=value;mode='fill';updateMode();[...colors.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)))},'paint-swatch');b.style.background=value;b.setAttribute('aria-label',name);b.title=name;b.setAttribute('aria-pressed',String(i===0));colors.append(b)});
 tools.append(colors);
 const action=make('div','paint-actions');
 const fill=btn('แตะเติมสี',()=>{mode='fill';updateMode()}),brush=btn('พู่กัน',()=>{mode='brush';updateMode()}),erase=btn('ยางลบ',()=>{mode='erase';updateMode()});
 const undo=btn('ย้อนกลับ',()=>{if(history.length)ctx.putImageData(history.pop(),0,0);undo.disabled=!history.length});
 const clear=btn('ล้างสี',()=>{if(!ready)return;remember();white();say('เริ่มระบายใหม่ได้เลย')});
 const save=btn('บันทึกภาพ PNG',()=>{if(!ready)return;const out=make('canvas');out.width=640;out.height=500;const x=out.getContext('2d');x.drawImage(canvas,0,0);x.drawImage(ink,0,0);out.toBlob(blob=>{if(!blob)return;const u=URL.createObjectURL(blob),a=make('a');a.href=u;a.download='kk-coloring-'+(Number(picker.value)+1)+'.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)},'image/png');onSave();say('ภาพสวยมาก!')},'primary');
 function updateMode(){for(const [b,m] of [[fill,'fill'],[brush,'brush'],[erase,'erase']])b.setAttribute('aria-pressed',String(mode===m));}
 action.append(fill,brush,erase,undo,clear,save);tools.append(action);host.append(stack,tools);updateMode();
 function coords(e){const r=canvas.getBoundingClientRect();return [Math.max(0,Math.min(639,Math.floor((e.clientX-r.left)*640/r.width))),Math.max(0,Math.min(499,Math.floor((e.clientY-r.top)*500/r.height)))]}
 function stroke(from,to){ctx.strokeStyle=mode==='erase'?'#fff':paint;ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=mode==='erase'?26:18;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();ctx.moveTo(...from);ctx.lineTo(...to);ctx.stroke();ctx.beginPath();ctx.arc(...to,ctx.lineWidth/2,0,Math.PI*2);ctx.fill()}
 canvas.addEventListener('pointerdown',e=>{if(!ready)return;e.preventDefault();const p=coords(e);remember();if(mode==='fill'){const im=ctx.getImageData(0,0,640,500),v=parseInt(paint.slice(1),16);flood(im.data,mask,640,500,...p,[v>>16,(v>>8)&255,v&255]);ctx.putImageData(im,0,0)}else{drawing=true;last=p;canvas.setPointerCapture(e.pointerId);stroke(p,p)}});
 canvas.addEventListener('pointermove',e=>{if(drawing){const p=coords(e);stroke(last,p);last=p}});for(const evt of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(evt,()=>{drawing=false});
 load(selected);
}
