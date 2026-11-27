var $=function(i){return document.getElementById(i)};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
var CONFIGURED=SB_URL.indexOf('YOUR-PROJECT')<0;
var sb=CONFIGURED?supabase.createClient(SB_URL,SB_KEY):null;

var DEF={name:'JALAL GOLD PRO AI',icon:'',color:'',img:'',small:'INTELLIGENT MARKET ANALYSIS',
h1:'اقرأ السوق بوضوح.\nواتخذ قرارك بثقة.',
p:'منصة التحليل الذكي للأسواق: تحليل متعدد المدارس للذهب والفضة والبيتكوين، مع مناطق العرض والطلب وخطط التداول.',
foot:'JALAL GOLD PRO AI © 2026 — أداة تحليلية تعليمية وليست ضماناً للربح أو توصية استثمارية.',
assets:[{s:'XAUUSD',n:'🥇 الذهب',e:'Gold / USD'},{s:'XAGUSD',n:'🥈 الفضة',e:'Silver / USD'},{s:'BTCUSD',n:'₿ البيتكوين',e:'Bitcoin / USD'}],
methods:[{k:'SMC',n:'Smart Money Concepts'},{k:'ICT',n:'Inner Circle Trader'},{k:'CRT',n:'Candle Range Theory'},{k:'PA',n:'Price Action'},{k:'S/D',n:'Supply & Demand'},{k:'LIQ',n:'Liquidity Analysis'},{k:'OF',n:'Order Flow'}],
zones:[{t:'supply',h:'منطقة عرض — Supply Zone',g:'ضغط بيعي · عرض / مقاومة',x:'Fresh / Tested — تأكيد الرفض مطلوب'},{t:'demand',h:'منطقة طلب — Demand Zone',g:'ضغط شرائي · طلب / دعم',x:'Fresh / Tested — تأكيد الارتداد مطلوب'}]};

function clone(o){return JSON.parse(JSON.stringify(o))}
async function loadCfg(){
  var cfg=clone(DEF);
  if(!sb)return cfg;
  var r=await sb.from('site_config').select('data').eq('id',1).maybeSingle();
  if(r.data&&r.data.data)for(var k in DEF)if(r.data.data[k]!==undefined)cfg[k]=r.data.data[k];
  return cfg}
function fillLogo(e,cfg){e.textContent='';
  if(cfg.img){var i=document.createElement('img');i.src=cfg.img;i.alt='';i.style.cssText='height:30px;vertical-align:middle;margin-inline-end:8px';e.appendChild(i)}
  else if(cfg.icon)e.appendChild(el('span','',cfg.icon+' '));
  e.appendChild(el('b','',cfg.name))}
function brand(cfg){document.title=cfg.name;
  var r=document.documentElement.style;
  if(cfg.color)r.setProperty('--gold',cfg.color);else r.removeProperty('--gold');
  document.querySelectorAll('.logo').forEach(function(e){fillLogo(e,cfg)})}
async function getMe(){
  if(!sb)return null;
  var s=(await sb.auth.getSession()).data.session;if(!s)return null;
  var p=await sb.from('profiles').select('*').eq('id',s.user.id).maybeSingle();
  return {user:s.user,profile:p.data}}
function errAr(e){var m=(e&&e.message||'').toLowerCase();
  if(m.indexOf('invalid login')>=0)return 'البريد أو كلمة المرور غير صحيحة.';
  if(m.indexOf('already registered')>=0)return 'هذا البريد مسجّل مسبقاً.';
  if(m.indexOf('password')>=0)return 'كلمة المرور ضعيفة: استخدم 6 أحرف على الأقل.';
  if(m.indexOf('email')>=0&&m.indexOf('confirm')>=0)return 'أكّد بريدك من الرسالة المرسلة إليك ثم سجّل الدخول.';
  return 'حدث خطأ: '+(e&&e.message||'غير معروف')}
