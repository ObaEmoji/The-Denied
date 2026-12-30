
// Ade's finisher (one video per opponent). Combo: down, down, front, X, square
(()=>{

const COMBO=['▼','▼','▶','✕','□'];
window.adeKpai=(cpu,done,foe)=>{
  // one video per opponent, e.g. ade-vs-oba.mp4
  const file='ade-vs-'+foe.toLowerCase().replace(/[^a-z0-9]/g,''),VID=file+'.mp4',POSTER=file+'.jpg';
  const host=view,end=host.querySelector('#end');
  const box=document.createElement('div');box.style.cssText='position:absolute;inset:0;z-index:15;background:#000;touch-action:none';
  const v=document.createElement('video');v.src=VID;v.poster=POSTER;v.playsInline=true;v.preload='auto';
  v.style.cssText='width:100%;height:100%;object-fit:contain';box.append(v);
  host.insertBefore(box,end);end.style.zIndex=20;
  const ui=document.createElement('div');box.append(ui);
  let step=0,over_=false,timer=0;
  const finish=()=>{if(over_)return;over_=true;clearTimeout(timer);ui.remove();if(host.isConnected)done()};
  const go=()=>{clearTimeout(timer);ui.remove();v.currentTime=0;v.onended=finish;v.onerror=finish;
    v.play().catch(()=>{v.muted=true;v.play().catch(finish)})};
  if(cpu){timer=setTimeout(go,900);return}
  const head=document.createElement('div');head.style.cssText='position:absolute;left:0;right:0;top:8vh;text-align:center;font:bold 11vh sans-serif;color:#ffc21a;text-shadow:0 0 2vh #7a0c05,0 .6vh 0 #7a0c05';head.textContent='KPAI AM!';
  const row=document.createElement('div');row.style.cssText='position:absolute;left:0;right:0;top:24vh;text-align:center;font-size:7vh;color:#fff';
  const marks=COMBO.map(c=>{const m=document.createElement('span');m.textContent=c;m.style.cssText='display:inline-block;margin:0 1.5vh';row.append(m);return m});
  ui.append(head,row);
  const press=k=>{
    step=k===COMBO[step]?step+1:(k===COMBO[0]?(step===2?2:1):0);
    marks.forEach((m,n)=>m.style.color=n<step?'#ffc21a':'#fff');
    if(step===COMBO.length)go();
  };
  [['▲','left',28,40.5],['◀','left',13.5,26],['▶','left',42.5,26],['▼','left',28,11.5],
   ['△','right',28,40.5],['○','right',13.5,26],['□','right',42.5,26],['✕','right',28,11.5]].forEach(([k,side,x,y])=>{
    const n=document.createElement('button');n.textContent=k;n.dataset.k=k;
    n.style.cssText='position:absolute;width:14vh;height:14vh;border-radius:50%;border:2px solid #d9b25a;background:#000a;color:#ffe9b0;font-size:6vh;padding:0;touch-action:none;'+side+':calc('+x+'vh - 7vh);bottom:'+(y-7)+'vh';
    n.onpointerdown=e=>{e.preventDefault();press(k)};ui.append(n);
  });
  timer=setTimeout(finish,7000);  // 7 seconds to enter the combo
};
})();
