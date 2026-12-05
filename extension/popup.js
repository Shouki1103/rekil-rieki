var BASE='https://shouki1103.github.io/rekil-rieki/';
var f=document.getElementById('f'), cur='';
function show(path){ cur=path; f.src=BASE+path+'?t='+Date.now(); document.getElementById('main').classList.toggle('on',path==='');document.getElementById('card').classList.toggle('on',path==='psa.html'); }
document.getElementById('main').addEventListener('click',function(){show('');});
document.getElementById('card').addEventListener('click',function(){show('psa.html');});
document.getElementById('tab').addEventListener('click',function(){ chrome.tabs.create({url:BASE+cur}); });
show('');
