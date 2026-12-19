(function(){
const Y='#FCB701',K='#161412',W='#fbf8f2',PK='#f4d2cc';
const S='stroke="#161412" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const use=(id,x,y,w,h,c)=>`<use href="#${id}" x="${x}" y="${y}" width="${w}" height="${h}"${c?` style="color:${c}"`:''}/>`;
const lab=(x,t)=>`<text x="${x}" y="252" text-anchor="middle" font-size="14" fill="#161412" font-family="Noto Sans SC,sans-serif" opacity=".7">${t}</text>`;
const shadow=(cx,y,w)=>`<ellipse cx="${cx}" cy="${y}" rx="${w}" ry="7" fill="#161412" opacity=".12"/>`;

const teeP='M-22,0 Q0,16 22,0 L58,10 L92,46 L72,70 L56,58 L56,176 L-56,176 L-56,58 L-72,70 L-92,46 L-58,10 Z';
const fold='<path d="M56,58 L56,176 L36,176 Q46,120 40,64 Z" fill="#161412" opacity=".07"/>';
const tee=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,184,70)}<path d="${teeP}" fill="${c}" ${S}/>${fold}<path d="M-22,0 Q0,22 22,0" fill="none" ${S}/>${inner||''}</g>`;
const polo=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,184,70)}<path d="${teeP}" fill="${c}" ${S}/>${fold}<path d="M-8,14 L-8,46 L8,46 L8,14" fill="${c}" ${S}/><path d="M-24,-2 L-2,22 L-28,20 Z M24,-2 L2,22 L28,20 Z" fill="${c}" ${S}/>${inner||''}</g>`;
const polob=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,184,70)}<path d="${teeP}" fill="${c}" ${S}/><path d="M-26,-2 Q0,10 26,-2 L24,8 Q0,18 -24,8 Z" fill="${c}" ${S}/>${inner||''}</g>`;
const hoodP='M-30,6 L-62,14 L-92,58 L-102,168 L-80,172 L-72,76 L-60,66 L-60,180 L60,180 L60,66 L72,76 L80,172 L102,168 L92,58 L62,14 L30,6 Z';
const hood=(cx,y,c,back,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,188,82)}${back?'':`<path d="M-34,12 Q-44,-36 0,-38 Q44,-36 34,12" fill="${c}" ${S}/>`}<path d="${hoodP}" fill="${c}" ${S}/>${back?`<path d="M-34,6 Q-40,40 0,44 Q40,40 34,6 Q0,-6 -34,6 Z" fill="${c}" ${S}/>`:`<path d="M-22,10 Q0,26 22,10" fill="none" ${S}/><path d="M-8,18 L-10,46 M8,18 L10,46" ${S}/><path d="M-40,124 L40,124 L48,164 L-48,164 Z" fill="none" ${S}/>`}<path d="M-60,170 L60,170 M-102,160 L-80,163 M102,160 L80,163" ${S} opacity=".6"/>${inner||''}</g>`;
const jacket=(cx,y,c,back,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,188,82)}<path d="${hoodP}" fill="${c}" ${S}/>${back?`<path d="M-30,6 Q0,16 30,6 L28,16 Q0,26 -28,16 Z" fill="${c}" ${S}/>`:`<path d="M-30,6 L-6,40 L-2,180 M30,6 L6,40" fill="none" ${S}/><path d="M-30,6 L-40,20 L-14,34 Z M30,6 L40,20 L14,34 Z" fill="${c}" ${S}/>${[70,100,130,160].map(v=>`<circle cx="6" cy="${v}" r="3" fill="#161412"/>`).join('')}`}<path d="M-60,170 L60,170" ${S} opacity=".6"/>${inner||''}</g>`;
const capF=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,104,80)}<path d="M-72,62 Q-76,-10 0,-16 Q76,-10 72,62 Z" fill="${c}" ${S}/><path d="M0,-16 L0,62 M-40,-6 Q-30,30 -30,62 M40,-6 Q30,30 30,62" fill="none" ${S} opacity=".5"/><circle cx="0" cy="-16" r="6" fill="${c}" ${S}/><path d="M-76,62 Q0,52 76,62 Q70,96 0,98 Q-70,96 -76,62 Z" fill="${c}" ${S}/><path d="M-70,70 Q0,62 70,70" fill="none" ${S} opacity=".4"/>${inner||''}</g>`;
const capB=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,104,80)}<path d="M-72,80 Q-76,-10 0,-16 Q76,-10 72,80 Z" fill="${c}" ${S}/><circle cx="0" cy="-16" r="6" fill="${c}" ${S}/><path d="M-30,80 Q-30,44 0,42 Q30,44 30,80" fill="${PK}" ${S}/><rect x="-40" y="58" width="80" height="12" rx="6" fill="${c}" ${S}/>${inner||''}</g>`;
const sockP='M-22,0 L22,0 L22,112 Q22,132 44,136 L74,142 Q92,146 90,162 Q88,180 68,180 L8,180 Q-22,180 -22,148 Z';
const sock=(cx,y,c,flip,inner)=>`<g transform="translate(${cx},${y}) scale(${flip?-1:1},1)">${shadow(20,188,52)}<path d="${sockP}" fill="${c}" ${S}/><path d="M-22,26 L22,26" ${S}/>${[-14,-6,2,10,18].map(v=>`<path d="M${v},4 L${v},22" ${S} stroke-width="1.6" opacity=".5"/>`).join('')}<path d="M48,142 Q60,180 90,166" fill="none" ${S} opacity=".35"/><path d="M-22,140 Q-10,180 10,180" fill="none" ${S} opacity=".35"/>${inner||''}</g>`;
const tote=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,214,90)}<path d="M-48,40 Q-48,-26 0,-26 Q48,-26 48,40" fill="none" stroke="#161412" stroke-width="12" stroke-linecap="round"/><path d="M-48,40 Q-48,-26 0,-26 Q48,-26 48,40" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M-80,40 L80,40 L86,206 L-86,206 Z" fill="${c}" ${S}/><path d="M80,40 L86,206 L66,206 L64,40 Z" fill="#161412" opacity=".07"/>${inner||''}</g>`;
const beanie=(cx,y,c,inner)=>`<g transform="translate(${cx},${y})">${shadow(0,150,92)}<path d="M-84,98 C-98,40 -70,8 -46,14 C-38,-16 -4,-22 10,-4 C26,-24 66,-14 66,14 C96,18 102,68 84,98 Z" fill="${c}" ${S}/><path d="M-40,90 C-46,60 -30,40 -12,40 M24,90 C26,60 40,46 56,50" fill="none" ${S} opacity=".35"/><rect x="-88" y="94" width="176" height="46" rx="12" fill="${c}" ${S}/><path d="M-88,94 L88,94" ${S}/>${Array.from({length:21},(_,i)=>`<path d="M${-80+i*8},100 L${-80+i*8},134" ${S} stroke-width="1.4" opacity=".35"/>`).join('')}${inner||''}</g>`;
const txt=(x,y,t,size,fam,c,extra)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="900" font-size="${size}" fill="${c}"${extra||''}>${t}</text>`;

const P=[
{id:'tee',name:'招牌 T 恤',alt:0,tag:'首发',first:1,
 svg:()=>tee(100,30,W,use('head',-48,26,30,28))+lab(100,'正面')+tee(300,30,W,use('head',-44,30,88,84)+use('word',-30,120,60,19,K))+lab(300,'背面'),
 place:'左胸小 Benny 头像。背面大 Benny 头像，下面是 benson.h 字标。',
 how:'水性丝网印，手感软。',
 fab:'白色，220g 精梳棉，常规版型。',
 story:'认识 Benny 的第一件。白底让招牌黄最跳。'},
{id:'polo',name:'Benny 同款 Polo',alt:1,tag:'下一批',
 svg:()=>polo(100,30,Y,use('gl',-50,32,28,12,K))+lab(100,'正面')+polob(300,30,Y,use('word',-18,22,36,11,K))+lab(300,'背面'),
 place:'左胸只绣一副留白眼镜，不绣脸。后领下一个小字标。',
 how:'黑线平绣。',
 fab:'招牌黄，珠地棉，透气。',
 story:'Benny 自己就穿黄 Polo 配黑裤。穿上它，你就是 Benny。'},
{id:'hoodie',name:'轮廓卫衣',alt:0,tag:'下一批',
 svg:()=>hood(100,40,K,0,use('word',-26,56,52,16,Y)+`<text transform="translate(-84,92) rotate(84)" font-family="Jost,sans-serif" font-weight="700" font-size="9" fill="${Y}">Seriously unserious.</text>`)+lab(100,'正面')+hood(300,40,K,1,use('sil',-50,58,100,88,Y))+lab(300,'背面'),
 place:'背后一个大大的黄色 Benny 轮廓。胸口小字标，左袖竖印 Seriously unserious.',
 how:'背面发泡印，有立体感；字标和袖字丝网印。',
 fab:'黑色，380g 毛圈棉，略宽松。',
 story:'没有五官，只有轮廓，照样认得出。'},
{id:'cap',name:'留白眼镜棒球帽',alt:1,tag:'首发',first:1,
 svg:()=>capF(100,70,K,use('gl',-34,14,68,30,Y))+lab(100,'正面')+capB(300,70,K,use('word',-28,22,56,17,Y))+lab(300,'背面'),
 place:'正面只有一副黄色留白眼镜。背面小字标。',
 how:'黄线平绣，线条加粗。',
 fab:'黑色斜纹棉，软顶六片帽，后扣可调。',
 story:'镜片是空的，每个戴的人都能放进自己的表情。均码。'},
{id:'socks',name:'左右不一样的袜子',alt:0,tag:'限定',
 svg:()=>sock(90,30,Y,0,use('gl',-18,46,36,16,K)+use('gl',-18,80,36,16,K)+txt(0,128,'认真',15,'Noto Sans SC,sans-serif',K))+lab(110,'左脚')+sock(330,30,Y,1,use('gl',-18,46,36,16,K)+use('gl',-18,80,36,16,K)+txt(0,128,'不正经',15,'Noto Sans SC,sans-serif',K,' transform="scale(-1,1)"'))+lab(310,'右脚'),
 place:'黄袜子上织一排黑色眼镜。左脚“认真”，右脚“不正经”。',
 how:'提花编织，图案直接织进去。',
 fab:'招牌黄，精梳棉中筒袜。',
 story:'左右不一样，就是一点温和的叛逆。'},
{id:'tote',name:'线稿帆布袋',alt:1,tag:'首发',first:1,
 svg:()=>tote(200,30,'#efe4cf',use('lines',-62,60,124,110,K)+txt(0,196,'认真地不正经',16,'Noto Sans SC,sans-serif',K))+lab(200,'正面'),
 place:'正面是 Benny 的黑色线稿，下面一行“认真地不正经”。',
 how:'单色丝网印，黑墨。',
 fab:'本色帆布，12 安士，内侧小口袋。',
 story:'每天背出门，让更多人认识 Benny。'},
{id:'jacket',name:'研究所教练夹克',alt:0,tag:'下一批',
 svg:()=>jacket(100,40,'#a9c8dc',0,use('word',-50,58,36,11,K))+lab(100,'正面')+jacket(300,40,'#a9c8dc',1,use('body',-24,30,48,96)+`<text x="0" y="150" text-anchor="middle" font-family="Jost,sans-serif" font-weight="700" font-size="11" fill="${K}">Stay curious.</text><text x="0" y="164" text-anchor="middle" font-family="Jost,sans-serif" font-weight="700" font-size="11" fill="${K}">Stay yourself.</text>`)+lab(300,'背面'),
 place:'背后 Benny 全身像和两行宣言 Stay curious. Stay yourself. 胸口小字标刺绣。',
 how:'全身像用彩色烫画，字标刺绣。',
 fab:'粉蓝色尼龙，薄内衬，按扣。',
 story:'日常研究所的制服。粉蓝配黄，有复古电影感。'},
{id:'beanie',name:'Benny 卷发毛线帽',alt:1,tag:'限定',
 svg:()=>beanie(200,60,Y,use('gl',-22,104,44,20,K))+lab(200,'正面'),
 place:'整顶帽子织成 Benny 卷发的形状，帽檐绣一副小眼镜。',
 how:'立体针织加小刺绣。',
 fab:'招牌黄，腈纶混羊毛，冬天戴。',
 story:'把 Benny 的头发戴在头上，就是“认真地不正经”本身。'}
];

const grid=document.getElementById('grid');
if(grid){
  grid.innerHTML=P.map(p=>`<article class="piece${p.alt?' alt':''}" id="p-${p.id}">
<div class="pic"><svg viewBox="0 0 400 262" role="img" aria-label="${p.name} 效果图">${p.svg()}</svg></div>
<div class="txt"><div class="top-row"><h3>${p.name}</h3><span class="tag${p.first?' first':''}">${p.tag}</span></div>
<dl><dt>位置</dt><dd>${p.place}</dd><dt>工艺</dt><dd>${p.how}</dd><dt>面料</dt><dd>${p.fab}</dd></dl>
<p class="story">${p.story}</p></div></article>`).join('');
}
})();
