(()=>{
 // Theme switcher: Ancient Forest (default) <-> Arcane Nexus.
 const themeButton=document.getElementById('themeSwitch');
 const themeLabel=themeButton?.querySelector('.theme-switch-label');
 const themeState=themeButton?.querySelector('.theme-switch-state');
 const themeIcon=themeButton?.querySelector('.theme-switch-icon');
 function applyTheme(theme){
  const arcane=theme==='arcane';
  document.documentElement.dataset.theme=arcane?'arcane':'forest';
  if(themeLabel) themeLabel.textContent=arcane?'ANCIENT FOREST':'ARCANE NEXUS';
  if(themeState) themeState.textContent=arcane?'ON':'OFF';
  if(themeIcon) themeIcon.textContent=arcane?'✦':'☾';
  if(themeButton) themeButton.setAttribute('aria-pressed',String(arcane));
  try{localStorage.setItem('runeSealerTheme',arcane?'arcane':'forest')}catch(_e){}
 }
 let savedTheme='forest';
 try{savedTheme=localStorage.getItem('runeSealerTheme')||'forest'}catch(_e){}
 applyTheme(savedTheme);
 themeButton?.addEventListener('click',()=>{
  applyTheme(document.documentElement.dataset.theme==='arcane'?'forest':'arcane');
 });

 const runes=[{name:'Ember',symbol:'✦',color:'#ed875f'},{name:'Tide',symbol:'≋',color:'#68c4e4'},{name:'Moss',symbol:'✥',color:'#9acb72'},{name:'Solar',symbol:'✧',color:'#edce72'},{name:'Void',symbol:'✣',color:'#b59ae9'},{name:'Frost',symbol:'△',color:'#9de4df'}];
 const $=id=>document.getElementById(id);
 let size=3,secret=[],guess=[],history=[],attempts=10,locked=false;
 function pad(n){return String(n).padStart(2,'0')}
 function start(n=size){
  size=n;
  // Setiap posisi diacak secara independen; rune boleh muncul berulang.
  secret=Array.from({length:size},()=>Math.floor(Math.random()*runes.length));
  guess=Array(size).fill(null);history=[];attempts=10;locked=false;
  $('left').textContent=attempts;$('slotcount').textContent=pad(size);$('turn').textContent='01';$('recordcount').textContent='0 / 10';
  $('message').textContent='Pilih rune untuk setiap slot, lalu uji segelnya.';
  $('history').innerHTML='<div class="empty-history">Riwayat tebakan akan muncul di sini. Perhatikan angka petunjuk untuk menyusun kombinasi berikutnya.</div>';
  $('modal').classList.remove('show');document.querySelectorAll('.mode').forEach(b=>b.classList.toggle('active',+b.dataset.size===size));render();
 }
 function render(){
  $('slots').innerHTML='';
  guess.forEach((v,i)=>{let b=document.createElement('button');b.className='slot'+(v!==null?' filled':'');b.style.setProperty('--rune',v!==null?runes[v].color:'#73816e');b.innerHTML='<span class="index">'+(i+1)+'</span>'+(v===null?'<span class="empty">＋</span>':'<span class="symbol" style="background-position:'+(-v*100/5)+'% 50%"></span>');b.title='Slot '+(i+1)+' — klik untuk mengosongkan';b.onclick=()=>{if(!locked){guess[i]=null;render()}};$('slots').appendChild(b)});
  $('palette').innerHTML='';
  runes.forEach((r,i)=>{let b=document.createElement('button');b.className='rune';b.style.setProperty('--rune',r.color);b.innerHTML='<span class="symbol" style="background-position:'+(-i*100/5)+'% 50%"></span><span>'+r.name+'</span>';b.disabled=locked;b.title='Pilih rune '+r.name+' (boleh berulang)';b.onclick=()=>add(i);$('palette').appendChild(b)});
  $('submit').disabled=locked||guess.some(v=>v===null);
 }
 function add(i){
  if(locked)return;
  const at=guess.indexOf(null);
  if(at<0){$('message').textContent='Semua slot sudah terisi. Klik salah satu slot untuk mengganti rune.';return}
  guess[at]=i;render();
}
 function score(g,s){
  let exact=0,gs=[],ss=[];g.forEach((v,i)=>{if(v===s[i])exact++;else{gs.push(v);ss.push(s[i])}});
  let misplaced=0;gs.forEach(v=>{let i=ss.indexOf(v);if(i>=0){misplaced++;ss.splice(i,1)}});return{exact,misplaced};
 }
 function record(g,result,number){
  if(!$('history').querySelector('.guessrow'))$('history').innerHTML='';
  let row=document.createElement('div');row.className='guessrow';
  let left=document.createElement('div');left.className='guessleft';
  let turn=document.createElement('span');turn.className='turn';turn.textContent=pad(number);
  let gems=document.createElement('div');gems.className='minirunes';
  g.forEach(v=>{let x=document.createElement('span');x.className='minirune';x.style.setProperty('--rune',runes[v].color);let icon=document.createElement('span');icon.className='symbol';icon.style.backgroundPosition=(-v*100/5)+'% 50%';x.appendChild(icon);gems.appendChild(x)});
  left.append(gems);
  let fb=document.createElement('div');fb.className='feedback';fb.setAttribute('aria-label','Percobaan '+number);
  fb.innerHTML='<span class="count exact" title="Rune tepat posisi"><b>'+result.exact+'</b></span><span class="count misplaced" title="Rune benar, posisi berbeda"><b>'+result.misplaced+'</b></span>';
  row.append(fb,left);$('history').append(row);$('history').scrollTop=$('history').scrollHeight;
 }
 function finish(win){
  locked=true;$('submit').disabled=true;$('resultKicker').textContent=win?'SEAL OPENED':'TRIAL ENDED';
  $('resultTitle').textContent=win?'The gate is open':'The seal remains closed';
  $('resultText').textContent=win?'Kombinasi berhasil ditemukan dalam '+(11-attempts)+' percobaan. Gerbang kuil terbuka!':'Kesempatan habis. Urutan yang benar: '+secret.map(i=>runes[i].name).join(' · ')+'.';
  $('modal').classList.add('show');
 }
 $('submit').onclick=()=>{
  if(locked||guess.some(v=>v===null))return;
  const result=score(guess,secret),number=11-attempts;record([...guess],result,number);
  attempts--;$('left').textContent=attempts;$('turn').textContent=pad(11-attempts);$('recordcount').textContent=(10-attempts)+' / 10 · OLDEST → NEWEST';
  if(result.exact===size){$('message').innerHTML='<strong>Perfect match!</strong> Segel berhasil dibuka.';finish(true);return}
  if(attempts===0){$('message').textContent='Energi percobaan telah habis.';finish(false);return}
  $('message').innerHTML='<strong>G '+result.exact+'</strong> tepat &nbsp;·&nbsp; <strong>Y '+result.misplaced+'</strong> salah posisi. Susun ulang rune.';
  guess=Array(size).fill(null);render();
 };
 $('clear').onclick=()=>{if(!locked){guess=Array(size).fill(null);render();$('message').textContent='Pilihan direset.'}};
 $('again').onclick=()=>start(size);
 const storyModal=$('storyModal');
 function sequenceCount(n,r){return Math.pow(n,r)}
 function openStory(){ $('bookCombos3').textContent=sequenceCount(6,3).toLocaleString('id-ID'); $('bookCombos5').textContent=sequenceCount(6,5).toLocaleString('id-ID'); storyModal.classList.add('open');storyModal.setAttribute('aria-hidden','false');$('closeStory').focus(); }
 function closeStory(){storyModal.classList.remove('open');storyModal.setAttribute('aria-hidden','true');$('openStory').focus();}
 $('openStory').onclick=openStory;$('closeStory').onclick=closeStory;$('bookDone').onclick=closeStory;
 storyModal.addEventListener('click',e=>{if(e.target===storyModal)closeStory()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&storyModal.classList.contains('open'))closeStory()});
 document.querySelectorAll('.mode').forEach(b=>b.onclick=()=>start(+b.dataset.size));
 start();
})();
