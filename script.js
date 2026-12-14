const pages=[...document.querySelectorAll('.page')];let unlocked=[false,false],timers={};
function showPage(n){if(n===5&&!unlocked.every(Boolean))return;pages.forEach(p=>p.classList.remove('active'));document.getElementById('page'+n).classList.add('active');window.scrollTo({top:0,behavior:'smooth'});sparkleBurst();if(n===5)confetti(100)}
function sparkleBurst(){for(let i=0;i<18;i++){const s=document.createElement('span');s.className='page-sparkle';s.textContent=['✦','✨','💖','⭐'][i%4];s.style.left=Math.random()*92+4+'vw';s.style.top=Math.random()*70+12+'vh';document.body.appendChild(s);setTimeout(()=>s.remove(),1300)}}
function unlock(i){unlocked[i]=true;if(unlocked.every(Boolean)){const b=document.getElementById('finalNav');b.disabled=false;b.textContent='Surprise 💖'}}
function confetti(count=45){for(let i=0;i<count;i++){let e=document.createElement('i');e.className='confetti-piece';e.style.left=Math.random()*100+'vw';e.style.background=['#ed5c9f','#a78bdf','#ffd166','#70d6b0','#72c7ee'][i%5];e.style.animationDelay=Math.random()*1.5+'s';document.body.appendChild(e);setTimeout(()=>e.remove(),5200)}}
function countdown(key,seconds,display,done){let t=seconds;document.getElementById(display).textContent=t;clearInterval(timers[key]);timers[key]=setInterval(()=>{t--;document.getElementById(display).textContent=t;if(t<=0){clearInterval(timers[key]);done(false)}},1000)}
// Game 1: Birthday Gift Memory — match six pairs.
const memoryItems=['🎁','🎂','🌼','🎈','🦋','✨'];
let memoryDeck=[],memoryFirst=null,memoryLock=false,memoryPairs=0,memoryMoves=0,memoryActive=false;
function startMemoryGame(){
  if(memoryActive)return; memoryActive=true; memoryPairs=0; memoryMoves=0; memoryFirst=null; memoryLock=false;
  memoryDeck=[...memoryItems,...memoryItems].sort(()=>Math.random()-.5);
  const grid=document.getElementById('memoryGrid'); grid.innerHTML='';
  memoryDeck.forEach((item,i)=>{const card=document.createElement('button');card.className='memory-card';card.dataset.item=item;card.innerHTML=`<span class="memory-card-inner"><span class="memory-face memory-front"></span><span class="memory-face memory-back">${item}</span></span>`;card.onclick=()=>flipMemoryCard(card);grid.appendChild(card)});
  document.getElementById('memoryIntro').style.display='none';document.getElementById('memoryNext').disabled=true;updateMemoryStats();
  document.getElementById('memoryMsg').textContent='Find two matching birthday surprises!';countdown('memory',45,'memoryTime',endMemoryGame);
}
function updateMemoryStats(){document.getElementById('memoryScore').textContent=memoryPairs+' / 6';document.getElementById('memoryMoves').textContent=memoryMoves}
function flipMemoryCard(card){
  if(!memoryActive||memoryLock||card.classList.contains('flipped')||card.classList.contains('matched'))return;
  card.classList.add('flipped');
  if(!memoryFirst){memoryFirst=card;return}
  memoryMoves++;updateMemoryStats();const second=card;memoryLock=true;
  if(memoryFirst.dataset.item===second.dataset.item){memoryFirst.classList.add('matched');second.classList.add('matched');memoryPairs++;updateMemoryStats();memoryFirst=null;memoryLock=false;document.getElementById('memoryMsg').textContent=['A perfect match! ✨','Jenith\'s birthday magic is growing! 🎉','Beautiful memory! 💖'][memoryPairs%3];if(memoryPairs===6)endMemoryGame(true)}
  else{memoryFirst.classList.add('shake');second.classList.add('shake');document.getElementById('memoryMsg').textContent='Almost! Try another pair 💫';setTimeout(()=>{memoryFirst.classList.remove('flipped','shake');second.classList.remove('flipped','shake');memoryFirst=null;memoryLock=false},700)}
}
function endMemoryGame(won=false){if(!memoryActive)return;memoryActive=false;clearInterval(timers.memory);if(won||memoryPairs===6){document.getElementById('memoryTime').textContent='✓';document.getElementById('memoryMsg').textContent='Every birthday surprise has a match! Brilliant! 🎁';document.getElementById('memoryNext').disabled=false;unlock(0);confetti(55)}else{document.getElementById('memoryMsg').textContent='Time is up! Shuffle the gifts and try again.';document.getElementById('memoryIntro').style.display='flex'}}

// Game 2: Birthday Word Mystery — unscramble five birthday words.
const wordChallenges=[
 {word:'HAPPY',scramble:'Y P P A H',hint:'The feeling we wish you every day 💖'},
 {word:'CAKE',scramble:'K E A C',hint:'A sweet birthday treat 🎂'},
 {word:'SMILE',scramble:'M I L E S',hint:'What makes your face glow 😊'},
 {word:'FLOWER',scramble:'W O L F E R',hint:'A beautiful gift from nature 🌸'},
 {word:'MELBA',scramble:'B A M E L',hint:'The birthday star’s lovely name 💕'}
];
let wordIndex=0,wordScore=0,wordActive=false,wordAnswered=false;
function startWordGame(){
 if(wordActive)return;wordActive=true;wordIndex=0;wordScore=0;wordAnswered=false;
 document.getElementById('wordIntro').style.display='none';document.getElementById('wordPlay').style.display='flex';
 document.getElementById('wordNext').disabled=true;document.getElementById('wordMsg').textContent='You can do it, birthday detective!';
 document.getElementById('wordScore').textContent='0';showWordChallenge();
 countdown('word',60,'wordTime',()=>finishWordGame(false));
}
function showWordChallenge(){
 const c=wordChallenges[wordIndex];wordAnswered=false;
 document.getElementById('wordRound').textContent=(wordIndex+1)+' / 5';
 document.getElementById('wordHint').textContent='💡 '+c.hint;
 document.getElementById('scrambledWord').textContent=c.scramble;
 document.getElementById('wordAnswer').value='';
 document.getElementById('wordFeedback').textContent='Unscramble the letters!';
 document.getElementById('wordAnswer').disabled=false;
 document.getElementById('wordAnswer').focus();
}
function checkWordAnswer(){
 if(!wordActive||wordAnswered)return;
 const answer=document.getElementById('wordAnswer').value.trim().toUpperCase().replace(/[^A-Z]/g,'');
 const feedback=document.getElementById('wordFeedback');
 if(answer===wordChallenges[wordIndex].word){
  wordAnswered=true;wordScore+=20;document.getElementById('wordScore').textContent=wordScore;
  feedback.textContent='Correct! You are amazing! 🎉';confetti(18);
  document.getElementById('wordAnswer').disabled=true;
  if(wordIndex===4){setTimeout(()=>finishWordGame(true),850)}
  else{setTimeout(()=>{wordIndex++;showWordChallenge()},950)}
 }else{feedback.textContent='Not quite! Try again, Akka’s birthday detective! 💫';}
}
function finishWordGame(won){
 if(!wordActive)return;wordActive=false;clearInterval(timers.word);
 if(won){document.getElementById('wordTime').textContent='✓';document.getElementById('wordMsg').textContent='All five words solved! Birthday superstar! 🏆';document.getElementById('wordFeedback').textContent='You unlocked Melba Akka’s birthday surprise! 💖';document.getElementById('wordNext').disabled=false;unlock(1);confetti(75)}
 else{document.getElementById('wordMsg').textContent='Time is up! Try the word mystery again.';document.getElementById('wordIntro').style.display='flex';document.getElementById('wordPlay').style.display='none';wordActive=false;}
}
// Pointer trail: birthday wishes appear wherever the cursor/finger moves.
const wishes=['Happy Birthday, Melba Akka! 💖','Keep smiling, Akka! 🌸','You are loved beyond words! ✨','Stay blessed always! 🎂','Keep shining brightly! 🌟','A little more magic for you! 💕'];const trailIcons=['🌸','✨','🦋','💗','🌟','🌷'];let trailCount=0,lastTrail=0;
const cursorHalo=document.createElement('div');cursorHalo.className='cursor-halo';document.body.appendChild(cursorHalo);
function birthdayTrail(e){cursorHalo.style.left=e.clientX+'px';cursorHalo.style.top=e.clientY+'px';let now=Date.now();if(now-lastTrail<65)return;lastTrail=now;let t=document.createElement('span');t.className='petal-cursor';t.textContent=trailIcons[trailCount%trailIcons.length];t.style.left=e.clientX+'px';t.style.top=e.clientY+'px';t.style.setProperty('--drift',(Math.random()*70-35)+'px');document.body.appendChild(t);setTimeout(()=>t.remove(),1250);if(trailCount%5===0){let w=document.createElement('span');w.className='wish-trail';w.textContent=wishes[(trailCount/5|0)%wishes.length];w.style.left=e.clientX+'px';w.style.top=e.clientY+'px';document.body.appendChild(w);setTimeout(()=>w.remove(),1900)}trailCount++}
document.addEventListener('pointermove',birthdayTrail,{passive:true});
confetti(24);


// Soft, occasional name sparkles make the hero feel alive without distracting from the games.
const nameSparkles = ['✦','✧','⋆','✨'];
function nameSparkle(){
  const hero = document.querySelector('.hero h1 span');
  if(!hero || document.hidden) return;
  const r = hero.getBoundingClientRect();
  const s = document.createElement('span');
  s.className = 'page-sparkle';
  s.textContent = nameSparkles[Math.floor(Math.random()*nameSparkles.length)];
  s.style.left = Math.max(4, Math.min(94, (r.left + Math.random()*r.width)/innerWidth*100)) + 'vw';
  s.style.top = Math.max(8, Math.min(78, (r.top + Math.random()*r.height)/innerHeight*100)) + 'vh';
  s.style.color = Math.random() > .5 ? '#9ff6df' : '#ffd3ec';
  document.body.appendChild(s);
  setTimeout(()=>s.remove(), 1200);
}
setInterval(nameSparkle, 1450);


// Extra birthday atmosphere: gentle floating hearts and sparkle reactions.
const ambientEmojis=['💗','🌸','✨','🦋','💕','🌷'];
function floatBirthdayHeart(){
  if(document.hidden)return;
  const heart=document.createElement('span');
  heart.className='ambient-heart';
  heart.textContent=ambientEmojis[Math.floor(Math.random()*ambientEmojis.length)];
  heart.style.left=(Math.random()*96+2)+'vw';
  heart.style.fontSize=(15+Math.random()*19)+'px';
  heart.style.animationDuration=(9+Math.random()*8)+'s';
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),18000);
}
setInterval(floatBirthdayHeart,1250);
document.addEventListener('pointerdown',e=>{
  const sparkle=document.createElement('span');
  sparkle.className='sparkle-tap';
  sparkle.textContent=['✨','💖','🌟','🌸'][Math.floor(Math.random()*4)];
  sparkle.style.left=e.clientX+'px';sparkle.style.top=e.clientY+'px';
  document.body.appendChild(sparkle);
  setTimeout(()=>sparkle.remove(),850);
});
