(()=>{const $=s=>document.querySelector(s);
$('main').prepend($('#theme'));
const toast=$('#toast'),say=(t,label,fn)=>{toast.textContent=t;if(label){const b=document.createElement('button');b.textContent=label;b.onclick=fn;toast.append(b)}toast.hidden=false};
// màu thanh trạng thái theo ngày/đêm
const meta=$('meta[name=theme-color]'),paint=()=>meta.content=document.documentElement.dataset.theme==='light'?'#8fcbea':'#0b1230';
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});paint();
// cài đặt ứng dụng
const btn=$('#install'),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;let ask;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;btn.hidden=false});
addEventListener('appinstalled',()=>btn.hidden=true);
const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);if(ios&&!standalone)btn.hidden=false;
btn.onclick=async()=>{if(ask){ask.prompt();await ask.userChoice;ask=null;btn.hidden=true}else say('Trên Safari: bấm Chia sẻ, chọn “Thêm vào MH chính”.','Đóng',()=>toast.hidden=true)};
// lối tắt: #draw, #quiz, #know đi thẳng vào tab
const tab=location.hash.slice(1),go=$('#nav [data-v="'+tab.replace(/[^a-z]/g,'')+'"]');
if(go){const g=$('#gate');if(g){g.hidden=true;$('main').inert=false;document.body.style.overflow='';$('#togate').hidden=false}go.click()}
$('#nav').addEventListener('click',()=>{if(getComputedStyle($('#nav')).position==='fixed')$('#view').scrollIntoView({block:'start'})});
addEventListener('offline',()=>say('Đang ngoại tuyến, trang vẫn dùng được.','Đóng',()=>toast.hidden=true));
addEventListener('online',()=>toast.hidden=true);
// ngoại tuyến và cập nhật
if('serviceWorker' in navigator){let had=!!navigator.serviceWorker.controller,done=false;
navigator.serviceWorker.register('sw.js').then(reg=>{const offer=w=>say('Có bản mới.','Cập nhật',()=>w.postMessage('skip'));
if(reg.waiting&&had)offer(reg.waiting);
reg.addEventListener('updatefound',()=>{const w=reg.installing;w.addEventListener('statechange',()=>{if(w.state==='installed'&&navigator.serviceWorker.controller)offer(w)})})}).catch(()=>{});
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!done){done=true;location.reload()}had=true})}})();
