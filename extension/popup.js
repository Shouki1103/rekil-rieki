// 公開中のアプリをそのまま開く。計算・手数料はアプリ側を直せば、この拡張機能は入れ直さなくても変わる
var BASE='https://shouki1103.github.io/rekil-rieki/';
var $=function(id){return document.getElementById(id);}, f=$('f'), cur='';
function show(path){
  cur=path; try{ localStorage.setItem('last',path); }catch(e){}
  $('main').classList.toggle('on',path===''); $('card').classList.toggle('on',path==='psa.html');
  $('msg').classList.toggle('on',!navigator.onLine);
  f.src=BASE+path+'?t='+Date.now();   // 毎回、保存分ではなく最新を読む
}
$('main').addEventListener('click',function(){ if(cur!=='') show(''); });
$('card').addEventListener('click',function(){ if(cur!=='psa.html') show('psa.html'); });
$('re').addEventListener('click',function(){ show(cur); });
$('tab').addEventListener('click',function(){ chrome.tabs.create({url:BASE+cur}); });
addEventListener('online',function(){ if($('msg').classList.contains('on')) show(cur); });
var last=''; try{ last=localStorage.getItem('last')||''; }catch(e){}
show(last==='psa.html'?last:'');
