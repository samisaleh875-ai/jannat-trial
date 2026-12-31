(()=>{'use strict';
const base='https://samisaleh875-ai.github.io/';
const doors=[
['القرءان الكريم','quran/','quran.webp','المصحف الشريف وقراءاته','quran'],
['التفسير','tafsir.html','tafsir.webp','معاني الآيات وأمهات كتب التفسير','quran'],
['علوم القرءان','ulum/','ulum.webp','القراءات والتجويد وعلوم التنزيل','quran'],
['الحديث الشريف','hadith','hadith.webp','مصادر الحديث وشروحه','knowledge'],
['موسوعة العلماء','ulama/','ulama.webp','تراجم العلماء وأعلام الأمة','knowledge'],
['موسوعة الشيوخ','shuyukh/','shuyukh.webp','السير والدروس والمواد العلمية','knowledge'],
['مواقيت الصلاة','prayer-times/','prayer.webp','مواقيت الصلاة وخدماتها','worship'],
['الأذكار','adhkar/','adhkar.webp','أذكار اليوم والليلة','worship'],
['الرقية الشرعية','ruqya.html','ruqya.webp','الرقية من القرآن والسنة','worship'],
['إذاعات القرءان','radio/','radioquran.webp','استمع إلى إذاعات القرآن','worship'],
['التسميع والمراجعة','muraja3a/','tasmi3.webp','التلاوة والمراجعة والتثبيت','quran'],
['الفقه الإسلامي','fatawa/','fiqh.webp','أبواب الفقه وأحكام العبادات','knowledge'],
['السيرة النبوية','seera/','seera.webp','السيرة النبوية ومحطاتها','knowledge'],
['التقويم الإسلامي',null,'calendar.webp','التاريخ الهجري والمناسبات','worship'],
['المكتبة الإسلامية','maktaba/','maktaba.webp','كتب ومراجع في العلوم الإسلامية','knowledge'],
['المقالات والدراسات','tadabbur/','articles.webp','مقالات وبحوث ودراسات','knowledge'],
['الدروس والمحاضرات','learn/','lectures.webp','مواد تعليمية ودروس علمية','knowledge'],
['الأسرة والمجتمع',null,'family.webp','التربية والقيم والعلاقات الأسرية','life'],
['ركن الأطفال','kids/','kids.webp','تعلم القرآن والقيم للصغار','life'],
['الموسوعة الإسلامية','mawsu/','encyclopedia.webp','موضوعات إسلامية متنوعة','knowledge'],
['أدوات إسلامية',null,'tools.webp','أدوات رقمية مساعدة','worship'],
['الراديو الإسلامي','radio/','radioislamic.webp','إذاعات وبرامج نافعة','worship'],
['معالم إسلامية','alam/','landmarks.webp','أعلام وأماكن من التاريخ الإسلامي','knowledge'],
['التطبيق الرسمي','apps/','app.webp','الوصول إلى الموسوعة عبر الهاتف','life']
];
const cards=document.getElementById('cards'),search=document.getElementById('search'),empty=document.getElementById('empty');
let active='all',query='';
function render(){cards.replaceChildren();let shown=0;doors.forEach((d,i)=>{const [name,path,img,desc,cat]=d;if(active!=='all'&&cat!==active)return;if(query&&!name.includes(query)&&!desc.includes(query))return;shown++;const el=document.createElement(path?'a':'article');el.className='card'+(!path?' soon':'');if(path){el.href=base+path;el.target='_blank';el.rel='noopener'}else{el.setAttribute('aria-disabled','true');el.title='هذا الباب غير متاح كرابط في هذه المعاينة';}
const media=document.createElement('div');media.className='card-media';const image=document.createElement('img');image.src=base+'cards-img/'+img;image.alt=name;image.loading='lazy';image.decoding='async';media.append(image);
const body=document.createElement('div');body.className='card-body';const title=document.createElement('div');title.className='card-title';const b=document.createElement('b');b.textContent=name;const num=document.createElement('span');num.className='card-index';num.textContent=String(i+1).padStart(2,'0');title.append(b,num);const p=document.createElement('div');p.className='card-desc';p.textContent=desc;const foot=document.createElement('div');foot.className='card-foot';const status=document.createElement('span');status.textContent=path?'استكشف الباب':'قيد الإعداد';const arrow=document.createElement('span');arrow.className='card-arrow';arrow.textContent=path?'←':'—';foot.append(status,arrow);body.append(title,p,foot);el.append(media,body);cards.append(el)});empty.classList.toggle('show',shown===0)}
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.filter;document.querySelectorAll('[data-filter]').forEach(x=>x.setAttribute('aria-pressed',String(x===btn)));render()}));
search.addEventListener('input',()=>{query=search.value.trim();render()});
document.getElementById('fontBtn').addEventListener('click',()=>{const now=parseFloat(getComputedStyle(document.body).fontSize);document.body.style.fontSize=(now>=20?17:now+1)+'px';const toast=document.getElementById('toast');toast.textContent='تم تعديل حجم النص لسهولة القراءة';toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),1700)});
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('doors').scrollIntoView({behavior:'smooth'}));
render();
})();