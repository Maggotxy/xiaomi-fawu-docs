'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
const viewer = $('#viewer');
const stage = $('#stage');
const menu = $('#menu');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? '关闭导航' : '打开导航');
  $('#primary').classList.toggle('visible', open);
}
menu.onclick = () => toggleNav(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleNav(false);
});

const review = 'demo-cases/review-03-outsourcing/';
const draft = 'demo-cases/draft-03-software-dev/';
const hr = 'demo-cases/consult-01-double-wage/';
const source = review + 'source-cleaning-outsourcing.docx';
const revision = review + 'review-03-contract-revision.docx';
const clean = review + 'review-03-clean.docx';
const reviewShot = review + 'review-03-review-top.png';
const redlineShot = review + 'review-03-revision.png';
const draftFile = draft + 'draft-03-software-dev.docx';
const citation = hr + 'consult-01-citation-entry.png';
const law = hr + 'consult-01-law-version.png';
const calendar = 'r9-s-reminders.png';
const archive = 'r9-s-contract-detail.png';
const rules = 'r9-s-rules-page.png';
const shots = [
  [redlineShot,'合同修订与批注','对照原件','#demo'],
  [draft + 'draft-03-draft-top.png','软件委托开发合同','下载初稿',draftFile],
  [law,'《劳动合同法》原文与版本','查看答复',citation],
  [rules,'公司规则与适用场景','查看合同模板','r9-s-templates-public.png'],
  [archive,'合同档案中的上传回稿入口','查看合同库','r9-s-contracts-list.png'],
  [calendar,'近期履约事项和日历','查看合同档案',archive]
];
const panels = all('#chapters details');
panels.forEach((panel, i) => {
  panel.addEventListener('toggle', () => {
    if (!panel.open) return;
    panels.forEach(other => { if (other !== panel) other.open = false; });
    const [path, title, label, url] = shots[i];
    $('#work-img').src = path;
    $('#work-img').alt = title;
    $('#work-caption').textContent = '工作台实拍：' + title;
    $('#work-link').href = url;
    $('#work-link').textContent = label;
  });
});
$('#work-shot').onclick = () => viewImages($('#work-img').alt, [$('#work-img').src]);
$('#rule-shot').onclick = () => viewImages('公司规则库', [rules]);
const versions = [
  ['十个工作日，限定的是考核。','考核结束后，服务方才能开票。甲方收票后还要审批，条款却没有约定审批时限。即使考核如期完成，服务方仍算不出到账日。','合同原件','下载原件',source,'查看审查实拍'],
  ['加上审批约束，还有期限要谈。','修订稿增加了考核结果书面通知和异议处理，明确不得以审批进度拖延付款。但“及时”究竟是几天，还需要双方谈妥。','修订稿 · 红字为实际新增内容','下载修订稿',revision,'查看修订实拍']
];
const fileLink = $('#open-file');
function edition(which) {
  all('[data-edition]').forEach((el, i) => el.setAttribute('aria-pressed', String(i === which)));
  const [title, body, state, file, href, label] = versions[which];
  $('#insertion').hidden = !which;
  $('#finding').textContent = title;
  $('#reason').textContent = body;
  $('#edition').textContent = state;
  fileLink.firstChild.data = file;
  fileLink.href = href;
  $('#see-review').firstChild.data = label;
  $('#see-review').onclick = () => viewImages('保洁服务外包合同审查', [reviewShot, redlineShot], [['原件',source],['带痕稿',revision],['净稿',clean]],which);
}
all('[data-edition]').forEach((el,i) => el.onclick = () => edition(i));
edition(0);

const reviews = [
  ['保洁服务外包合同','付款要等审批，服务方怎么争取明确的收款条件？','03-outsourcing','source-cleaning-outsourcing','03'],
  ['专用设备及维保采购','供应商拟定的管辖条款，和本公司的签约规则一致吗？','01-equipment','source-equipment-purchase','01'],
  ['服务站建设货物采购','争议解决方式、生效时间与合同份数，哪些约定互相矛盾？','02-office-lease','source-procurement-contract','02']
].map(([title,question,dir,file,id]) => {
  const root='demo-cases/review-'+dir+'/', path=root+'review-'+id;
  const photos=id==='01'?['-review','-revision']:['-review-top','-review-bottom','-revision'];
  return {title,question,images:photos.map(s=>path+s+'.png'),files:[['原件',root+file+'.docx'],['修订稿',path+'-contract-revision.docx'],['净稿',path+'-clean.docx']]};
});
const drafts = [
  ['软件委托开发合同','项目分两期交付，源码归甲方，验收和尾款怎么约定？','03-software-dev'],
  ['办公室租赁合同','月租一万二，押二付三，合同里还缺哪些信息？','02-property-lease'],
  ['仓库管理员劳动合同','合同期限三年，试用期两个月，怎样填入企业模板？','01-labor-contract']
].map(([title,question,dir])=>{
  const root='demo-cases/draft-'+dir+'/draft-',id=dir.slice(0,2);
  return {title,question,images:(id==='01'?['list','document']:['draft-top','draft-bottom']).map(s=>root+id+'-'+s+'.png'),files:[['下载合同初稿',root+dir+'.docx']]};
});
const consults = [
  ['未签劳动合同','没签劳动合同，二倍工资怎么算？','01-double-wage'],
  ['员工违纪','员工违纪想辞退，要准备哪些材料？','02-disciplinary-dismissal'],
  ['竞业限制','竞业限制必须给补偿吗？','03-noncompete'],
  ['货款催收','欠款多久过诉讼时效？','04-limitation-period'],
  ['试用期解除','试用期想辞退员工可以吗，要赔多少？','05-probation-dismissal']
].map(([title,question,dir])=>{
  const id=dir.slice(0,2), root='demo-cases/consult-'+dir+'/consult-'+id+'-';
  return {title,question,images:(id==='01'?['answer-top','citation-entry','law-version']:['answer-top','answer-bottom']).map(s=>root+s+'.png'),files:[]};
});
const groups=[reviews,drafts,consults];
function listCases(group) {
  all('.case-picker button').forEach((button,i) => button.setAttribute('aria-pressed', String(i === group)));
  $('#case-list').replaceChildren(...groups[group].map(item => {
    const button = document.createElement('button');
    button.className='case';
    button.innerHTML='<strong></strong><span></span><svg aria-hidden="true"><use href="#right"/></svg>';
    button.querySelector('strong').textContent=item.title;
    button.querySelector('span').textContent=item.question;
    button.onclick=()=>viewImages(item.title,item.images,item.files);
    return button;
  }));
}
all('.case-picker button').forEach((b,i) => b.onclick=()=>listCases(i));
listCases(0);

const slides = [
  ['小觅法务，天津觅经科技有限公司自主研发的企业法务智能体。'],
  ['面向中小企业，结合公司规则和企业档案，协助处理合同、用工和履约。',['观看工作台实录','demo.mp4',70,632,160]],
  ['将公司的签约要求、谈妥的合同版本和履约安排保存在企业工作台。'],
  ['小觅可交付审查意见、合同初稿、带痕修订稿、用工材料清单、回稿差异和履约提醒。'],
  ['自研法务任务系统判断委托，按事项查找企业资料，按权限与版本操作文书。'],
  ['决策模型筛选适用规则。三年质保要求不决定预付款比例。',['打开公司规则库实拍',rules,69,626,190]],
  ['合同审查和修订：十个工作日是考核期限，付款审批时间另需约定。',['下载合同原件',source,69,626,135],['下载带痕修订稿',revision,283,626,159],['下载净版合同',clean,523,626,141]],
  ['用工咨询，核对法条原文及仍需确认的事实。',['查看咨询答复',citation,70,627,135],['打开法条原文实拍',law,328,627,181]],
  ['新旧稿件对照后，确认合同版本并调整相应的履约提醒。',['查看合同档案',archive,70,624,132],['查看履约日历',calendar,326,624,137]],
  ['小觅法务，企业法务智能体。',['进入企业法务工作台','https://app.mjvia.com/',73,487,200],['查看 11 个实操案例','#cases',73,537,176]]
];
let mode, position, pages;
const full=$('#full');
if (!viewer.requestFullscreen) full.hidden=true;
full.onclick=async()=>{
  if (document.fullscreenElement) await document.exitFullscreen();
  else await viewer.requestFullscreen();
};
function linkTo([label,href]) {
  const a=document.createElement('a');
  a.href=href;
  a.textContent=label;
  if (href.startsWith('#')) a.onclick=()=>viewer.close();
  else if (href.endsWith('.docx')) a.download='';
  else {a.target='_blank';a.rel='noopener';}
  return a;
}
function openViewer(type,title,list,files=[],start=0) {
  mode=type;
  pages=list;
  $('#view-title').textContent=title;
  $('#materials').replaceChildren(...files.map(linkTo));
  $('.pager').hidden=list.length<=1;
  if (!viewer.open) viewer.showModal();
  display(start);
}
function viewImages(title,images,files=[],start=0) {
  openViewer('image',title,images,files,start);
}
function display(index) {
  position=index;
  stage.replaceChildren();
  stage.classList.remove('zoom');
  stage.scrollTo(0,0);
  $('#prev').disabled=index===0;
  $('#next').disabled=index===pages.length-1;
  $('#count').textContent=(index+1)+' / '+pages.length;
  if (mode==='video') {
    const movie=document.createElement('video');
    movie.src='demo.mp4';
    movie.controls=true;
    movie.playsInline=true;
    movie.poster='poster.png';
    movie.autoplay=true;
    stage.append(movie);
    return;
  }
  const img=new Image();
  if (mode==='slides') {
    const [description,...links]=pages[index],frame=document.createElement('div');
    frame.className='pageframe';
    frame.append(img);
    img.src='show-'+(index+1)+'.webp?v=business';
    img.alt=description;
    for(const entry of links){
      const [label,,x,y,width]=entry;
      const a=linkTo(entry);
      a.setAttribute('aria-label',label);
      a.textContent='';
      Object.assign(a.style,{left:x/12.8+'%',top:y/7.2+'%',width:width/12.8+'%',height:'5.5%'});
      frame.append(a);
    }
    $('#materials').replaceChildren(...links.map(linkTo));
    stage.append(frame);
  } else {
    img.alt=$('#view-title').textContent+'，实拍第 '+(index+1)+' 张';
    img.src=pages[index];
    img.onclick=event=>{
      const x=event.offsetX/img.clientWidth,y=event.offsetY/img.clientHeight;
      const zoom=stage.classList.toggle('zoom');
      if(zoom) stage.scrollTo(img.width*x-stage.clientWidth/2,img.height*y-stage.clientHeight/2);
    };
    stage.append(img);
  }
  img.onerror=()=>stage.replaceChildren(linkTo(['图片未能加载，打开原文件',img.src]));
}
function move(step) {
  const target=position+step;
  if (target>=0 && target<pages.length) display(target);
}
$('#prev').onclick=()=>move(-1);
$('#next').onclick=()=>move(1);
$('#leave').onclick=()=>viewer.close();
viewer.addEventListener('close',()=>{
  stage.replaceChildren();
  if (document.fullscreenElement===viewer) document.exitFullscreen();
  if (location.hash==='#slides') history.replaceState(null,'',location.pathname+location.search);
});
all('[data-film]').forEach(button => button.onclick=()=>openViewer('video','小觅法务工作台实录',['demo.mp4'],[['打开视频原文件','demo.mp4']]));
document.addEventListener('keydown',event=>{
  if(!viewer.open){if(event.key==='Escape') toggleNav(false);return;}
  if(mode==='video'||event.altKey||event.ctrlKey||event.metaKey) return;
  if(['ArrowRight','PageDown','ArrowLeft','PageUp','Home','End'].includes(event.key))event.preventDefault();
  if(event.key==='ArrowRight'||event.key==='PageDown')move(1);
  if(event.key==='ArrowLeft'||event.key==='PageUp')move(-1);
  if(event.key==='Home')display(0);
  if(event.key==='End')display(pages.length-1);
});
let touch;
stage.addEventListener('touchstart',e=>{
  touch=e.touches.length===1?e.touches[0]:null;
},{passive:true});
stage.addEventListener('touchend',e=>{
  if(!touch||mode==='video'||stage.classList.contains('zoom'))return;
  const dx=e.changedTouches[0].clientX-touch.clientX,dy=e.changedTouches[0].clientY-touch.clientY;
  if(Math.abs(dx)>55 && Math.abs(dx)>1.6*Math.abs(dy))move(dx<0?1:-1);
  touch=null;
},{passive:true});
function route(){
  if(location.hash==='#slides') openViewer('slides','小觅法务产品介绍',slides);
  else if(viewer.open) viewer.close();
}
window.addEventListener('hashchange',route);
route();
