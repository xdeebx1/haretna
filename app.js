const SHOPS=[
{id:'attar',name:'العطار',tag:'دكان الأعشاب وروايح زمان',awn:'#5f6b3a',sign:'عطارة',
 body:['أول ما تقرّب من الدكان تسبقك الريحة: كمون وقرفة وينسون وحبهان. العطار ما كانش بيبيع بضاعة بس، كان بيسمع الشكوى وبيوصف شاي أو شراب أعشاب يريّح.','الزباين بتيجي بنفس الطلب كل مرة، وهو عارفهم ومعاه مقاديرهم من غير ما يسأل. بالنسبة للحارة، كلمته كانت موضع ثقة.'],
 things:['كمون','قرفة','ينسون','حبهان','قرنفل','نعناع مجفف']},
{id:'hallaq',name:'الحلاق',tag:'كرسي واحد وكلام كتير',awn:'#8c2f39',sign:'حلاقة',
 body:['كرسي ومراية كبيرة وموس وفوطة بيضا. الحلاق مش بس بيظبط الشعر، ده بيعرف أخبار الحارة كلها قبل ما تتقال.','بين الصابون والمقص بتتحل خناقات وبتتحكي حكايات، وبتخرج منه أخف وأحلى.'],
 things:['كرسي','مراية','موس','فوطة','كولونيا','مقص']},
{id:'qahwa',name:'القهوة',tag:'الدومينو والشاي والونس',awn:'#a05a1c',sign:'قهوة',
 body:['كراسي خشب على الرصيف وصوت طاولة ودومينو، وشاي بيتقدم على صينية نحاس. القهوة هي صالون الحارة: كل واحد له ركنه وكل ركن له حكاية.','هنا بتتقال النكتة وبيتحكي الخبر، وهنا الراجل الكبير بيحكي لولاد الحارة عن زمان.'],
 things:['شاي','طاولة','دومينو','كراسي خشب','صينية','كوباية']},
{id:'forn',name:'الفرن',tag:'ريحة العيش الساخن',awn:'#b8862b',sign:'فرن',
 body:['الصبح بدري، الفرن أول من يصحى. ريحة العيش بتطلع قبل الشمس، والطابور قدامه بيتحول لسلام وسؤال على الأحوال.','الخباز بيعرف كل بيت محتاج كام رغيف، واللي ما معاهوش النهاردة يبقى عليه الحساب بكرة.'],
 things:['عيش بلدي','عيش شمسي','فطير','مقشرة الفرن','نار الفرن']},
{id:'baqal',name:'بقال الحارة',tag:'الدفتر والثقة',awn:'#3d5a6b',sign:'بقالة',
 body:['برطمانات وأكياس ورق ودفتر كبير. "اكتبها عليا" جملة بتتقال كل يوم، والدفتر بيتصفى في أول الشهر من غير مشاكل.','الأمانة هنا رأس المال: البقال بيعرف أسامي أولادك، وأنت بتعرف إنه ما بيغشّش في الميزان.'],
 things:['سكر','شاي','أرز','عدس','جبنة','دفتر الحساب']},
{id:'bayt',name:'بيت الحارة',tag:'السطح والبلكونة واللمّة',awn:'#6b3b5a',sign:'بيتنا',
 body:['من البلكونة تنده على جارتك، وعلى السطح الغسيل والحمام والسمر بالليل. البيوت متلزقة والقلوب كمان.','لو حد تعب، الحارة كلها بتعرف في دقايق. ولو حد فرح، الزغاريد بتوصل آخر الشارع.'],
 things:['بلكونة','سطح','فانوس','حبل غسيل','حمام','لمّة']}];
const GAPS=[['"اللي معاه قرش يسأل على اللي معاهوش."','قيمة الجدعنة'],['"الجار قبل الدار."','قيمة الجيرة'],['"الكبير كبير، حتى لو الزمن غيّر."','قيمة الاحترام'],['"الكلمة أمانة."','قيمة الأمانة'],['"الحارة كلها بيت واحد."','قيمة اللمّة']];
function art(s,big){const w=300,items=s.things.slice(0,4);
return `<svg viewBox="0 0 400 330" xmlns="http://www.w3.org/2000/svg">
<defs><pattern id="st${s.id}" width="40" height="20" patternUnits="userSpaceOnUse"><rect width="40" height="20" fill="#3b2516"/><path d="M0 0H40M0 10H40M20 0V10M0 10V20" stroke="#26160c" stroke-width="2"/></pattern>
<linearGradient id="gl${s.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9a8"/><stop offset="1" stop-color="#d98a2b"/></linearGradient></defs>
${big?`<g>`:`<g>`}
<rect x="20" y="30" width="360" height="290" fill="url(#st${s.id})" rx="6"/>
<rect x="20" y="30" width="360" height="52" fill="#1b0f08"/>
<text x="200" y="68" text-anchor="middle" font-family="Reem Kufi,Amiri,serif" font-size="34" fill="#f5c26b">${s.sign}</text>
<path d="M10 84H390L372 140H28Z" fill="${s.awn}"/>
${[0,1,2,3,4,5,6,7].map(i=>`<path d="M${10+i*47.5} 84h47.5l-${i%2?3:0} 56h-${i%2?44:47}z" fill="${i%2?'#f4e6cf':s.awn}" opacity=".95"/>`).join('')}
<rect x="40" y="160" width="170" height="120" fill="#150d09" stroke="#6b4a2b" stroke-width="6"/>
<rect x="46" y="166" width="158" height="108" fill="url(#gl${s.id})" opacity=".85"/>
${items.map((t,i)=>`<g><rect x="${58+i*37}" y="${200+(i%2)*10}" width="26" height="${60-(i%2)*10}" rx="5" fill="${i%2?'#7a4a1f':'#4a2c14'}"/><rect x="${58+i*37}" y="${200+(i%2)*10}" width="26" height="8" rx="3" fill="#f4e6cf"/></g>`).join('')}
<rect x="46" y="270" width="158" height="6" fill="#3a2518"/>
<path d="M232 160h112v160H232z" fill="#3a2010" stroke="#6b4a2b" stroke-width="6"/>
<path d="M240 168h96v144h-96z" fill="#5c3418"/><circle cx="326" cy="244" r="5" fill="#f5c26b"/>
<circle cx="288" cy="190" r="14" fill="#f5c26b" opacity=".25"/>
<rect x="20" y="320" width="360" height="10" fill="#0d0705"/>
<line x1="60" y1="30" x2="60" y2="0" stroke="#6b4a2b" stroke-width="3"/><circle cx="60" cy="14" r="9" fill="#ffe9a8"/><circle cx="60" cy="14" r="22" fill="#f5c26b" opacity=".25"/>
<line x1="340" y1="30" x2="340" y2="0" stroke="#6b4a2b" stroke-width="3"/><circle cx="340" cy="14" r="9" fill="#ffe9a8"/><circle cx="340" cy="14" r="22" fill="#f5c26b" opacity=".25"/>
</g></svg>`}
const alley=document.getElementById('alley'),nav=document.getElementById('nav');
const ar=n=>String(n+1).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
SHOPS.forEach((s,i)=>{
 alley.insertAdjacentHTML('beforeend',`<section class="shop" id="shop-${i}" data-i="${i}">
 <div class="art" data-i="${i}" role="button" tabindex="0" aria-label="ادخل ${s.name}">${art(s)}</div>
 <div class="txt"><span class="num">المحل ${ar(i)} من ٦</span><h2>${s.name}</h2><p class="tag">${s.tag}</p><button class="open" data-i="${i}">ادخل المحل</button></div></section>`);
 if(i<GAPS.length&&i<SHOPS.length-0)alley.insertAdjacentHTML('beforeend',`<div class="gap"><q>${GAPS[i][0]}</q><small>${GAPS[i][1]}</small></div>`);
 nav.insertAdjacentHTML('beforeend',`<a href="#shop-${i}" aria-label="${s.name}"><span>${s.name}</span></a>`);
});
document.getElementById('mapdots').innerHTML=SHOPS.map((s,i)=>{const x=90+i*124,y=i%2?190:80;
 return `<g class="dot" data-i="${i}"><circle cx="${x}" cy="${y===80?110:150}" r="12"/><text x="${x}" y="${y===80?80:195}">${s.name}</text></g>`}).join('');
const modal=document.getElementById('modal');
function openShop(i){const s=SHOPS[i];document.getElementById('mart').innerHTML=art(s,true);
 mtitle.textContent=s.name;mtag.textContent=s.tag;
 mbody.innerHTML=s.body.map(p=>`<p>${p}</p>`).join('');
 mthings.innerHTML=s.things.map(t=>`<li>${t}</li>`).join('');modal.hidden=false;document.body.style.overflow='hidden';close.focus()}
function closeM(){modal.hidden=true;document.body.style.overflow=''}
document.addEventListener('click',e=>{const t=e.target.closest('[data-i]');if(t&&!t.classList.contains('shop')){if(t.classList.contains('dot')){document.getElementById('shop-'+t.dataset.i).scrollIntoView({behavior:'smooth'})}else openShop(+t.dataset.i)}
 if(e.target===modal)closeM()});
document.getElementById('close').onclick=closeM;
addEventListener('keydown',e=>{if(e.key==='Escape')closeM();if(e.key==='Enter'&&e.target.classList.contains('art'))openShop(+e.target.dataset.i)});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');const i=e.target.dataset.i;[...nav.children].forEach((a,k)=>a.classList.toggle('on',k==i))}}),{threshold:.25});
document.querySelectorAll('.shop').forEach(s=>io.observe(s));
const bar=document.getElementById('bar');
addEventListener('scroll',()=>{bar.style.width=(scrollY/(document.body.scrollHeight-innerHeight)*100)+'%'},{passive:true});
/* quiz */
const Q=[['"اكتبها عليا وأحاسبك أول الشهر."',['العطار','بقال الحارة','الحلاق'],1],['"اتفضل اقعد، الشاي على حسابي النهاردة."',['صاحب القهوة','الخباز','الحلاق'],0],['"الصبح بدري، العيش لسه سخن."',['الحلاق','العطار','الخباز'],2],['"خد النعناع ده، هيريّح بطنك."',['العطار','صاحب القهوة','بقال الحارة'],0],['"نعيمًا يا باشا، ولا أحلى من كده!"',['الخباز','الحلاق','الجار'],1]];
let qi=0,sc=0;const qb=document.getElementById('qbox');
function showQ(){if(qi>=Q.length){qb.innerHTML=`<div class="qq">نتيجتك ${sc} من ${Q.length}</div><p>${sc>=4?'ابن حارة أصيل!':'لسه محتاج تلف في الحارة شوية.'}</p><button class="open qnext" id="again">من الأول</button>`;again.onclick=()=>{qi=0;sc=0;showQ()};return}
 const[q,o,a]=Q[qi];qb.innerHTML=`<div class="qq">${q}</div><div class="opts">${o.map((t,k)=>`<button data-k="${k}">${t}</button>`).join('')}</div>`;
 qb.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k==a)sc++;qb.querySelectorAll('.opts button').forEach(x=>{x.disabled=true;if(+x.dataset.k==a)x.classList.add('ok')});if(k!=a)b.classList.add('no');
  qb.insertAdjacentHTML('beforeend','<button class="open qnext" id="nx">التالي</button>');nx.onclick=()=>{qi++;showQ()}})}
showQ();
/* ambience: generated, off by default */
let ctx,node,on=false;const sb=document.getElementById('sound');
sb.onclick=()=>{on=!on;sb.setAttribute('aria-pressed',on);sb.textContent=on?'🔊 أجواء':'🔇 أجواء';
 if(on){ctx=ctx||new (window.AudioContext||webkitAudioContext)();const n=ctx.sampleRate*2,b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<n;i++){l=(l+0.02*(Math.random()*2-1))/1.02;d[i]=l*3}
  node=ctx.createBufferSource();node.buffer=b;node.loop=true;const g=ctx.createGain();g.gain.value=.25;node.connect(g).connect(ctx.destination);node.start()}else if(node){node.stop()}};
if(location.hash.startsWith('#open-'))openShop(+location.hash.slice(6));
