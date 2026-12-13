
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const fa=n=>n.toLocaleString('fa-IR',{maximumFractionDigits:1});
$('#burger').onclick=e=>e.currentTarget.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
addEventListener('scroll',()=>{const h=document.documentElement;$('#progress').style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100||0)+'%'},{passive:true});
if('IntersectionObserver' in window){document.documentElement.classList.add('js');const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}));$$('.reveal').forEach(el=>io.observe(el))}
if($('#rt'))$('#rt').textContent=fa(Math.max(1,Math.round($('.prose').innerText.split(/\s+/).length/200)))+' دقیقه مطالعه';
if($('#search')){let cat='همه';const run=()=>{const q=$('#search').value.trim();let n=0;$$('.card').forEach(c=>{const ok=(cat==='همه'||c.dataset.cat===cat)&&c.dataset.search.toLowerCase().includes(q.toLowerCase());c.hidden=!ok;if(ok)n++});$('#empty').hidden=n>0};
$('#search').oninput=run;$$('.chips button').forEach(b=>b.onclick=()=>{cat=b.dataset.f;$$('.chips button').forEach(x=>x.classList.toggle('on',x===b));run()})}
if($('#res')){const share={1:[1,0],2:[.9,.6],3:[.8,.5],4:[.7,.4],5:[.6,.3],6:[.5,.25]};const run=()=>{const c=+$('#cnt').value,p=$('#pos');p.options[1].disabled=c===1;if(c===1)p.value='1';const s=share[c][p.value-1];$('#res').textContent=fa(+$('#idx').value*s)+' امتیاز ('+fa(s*100)+'٪ سهم)'};$$('.calc select').forEach(e=>e.onchange=run);run()}
if($('#vimg')){let i=0;const P=Array.from({length:22},(_,k)=>k+1);const show=()=>{const u='page-'+P[i]+'.webp';$('#vimg').src=u;$('#vfull').href=u;$('#vnum').textContent=fa(i+1)+' از '+fa(P.length);$('#prev').disabled=!i;$('#next').disabled=i===P.length-1};
const go=d=>{i=Math.min(P.length-1,Math.max(0,i+d));show()};$('#prev').onclick=()=>go(-1);$('#next').onclick=()=>go(1);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(1);if(e.key==='ArrowRight')go(-1)});let x;const st=$('.stage');st.ontouchstart=e=>x=e.touches[0].clientX;st.ontouchend=e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(d>0?1:-1)};show()}
$$('.form').forEach(f=>{const msg=f.querySelector('.fmsg'),say=t=>{msg.textContent=t;msg.hidden=false};
const to=(window.FORM_EMAIL||'').trim();
f.addEventListener('submit',e=>{const file=f.querySelector('[type=file]');
if(file&&file.files[0]&&file.files[0].size>10*1024*1024){e.preventDefault();return say('حجم فایل بیشتر از ۱۰ مگابایت است.')}
if(/claude/.test(location.hostname)){e.preventDefault();return say('در پیش‌نمایش، ارسال فعال نیست. فرم پس از انتشار سایت کار می‌کند.')}
if(!to){e.preventDefault();return say('فرم هنوز فعال نشده است: ایمیل نشریه در فایل config.js ثبت نشده.')}
f.action='https://formsubmit.co/'+encodeURIComponent(to).replace('%40','@');
f.elements['_next'].value=new URL('thanks.html',location.href).href})});
const cv=$('#cells');if(cv&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const g=cv.getContext('2d');let W,H;const size=()=>{W=cv.width=cv.offsetWidth;H=cv.height=cv.offsetHeight};size();addEventListener('resize',size);
const D=Array.from({length:45},()=>({x:Math.random(),y:Math.random(),r:Math.random()*2.5+.8,v:Math.random()*.0004+.0001}));
(function f(){g.clearRect(0,0,W,H);g.fillStyle='rgba(160,195,255,.45)';D.forEach(d=>{d.y=(d.y-d.v+1)%1;g.beginPath();g.arc(d.x*W,d.y*H,d.r,0,7);g.fill()});requestAnimationFrame(f)})()}
