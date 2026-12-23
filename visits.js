(async()=>{
 const code='ivanrodionoff-design';
 if(!code || location.origin!=='https://ivanrodionoff-design.github.io') return;
 const host='https://'+code+'.goatcounter.com';
 const tracker=document.createElement('script');
 tracker.dataset.goatcounter=host+'/count';
 tracker.dataset.goatcounterSettings=JSON.stringify({path:'/site',title:'Мастерская',referrer:'direct'});
 tracker.src='https://gc.zgo.at/count.js';
 tracker.referrerPolicy='no-referrer';
 document.head.append(tracker);
 const badge=document.querySelector('#visits');
 if(!badge)return;
 async function refresh(){
 try{
 const response=await fetch(host+'/counter/%2Fsite.json',{credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(5000)});
 if(!response.ok)return;
 const {count}=await response.json();
 if(typeof count!=='string'||!/^\d[\d,.\s]*$/.test(count))return;
 const n=Number(count.replace(/\D/g,''));
 if(!Number.isSafeInteger(n)||n<0)return;
 badge.querySelector('b').textContent=new Intl.NumberFormat('ru-RU').format(n);
 badge.hidden=false;
 }catch{}
 }
 refresh();
 setInterval(()=>{if(!document.hidden) refresh()},3600000);
})();
