const QUESTIONS = [
  {q:'What do rockets use to go UP?', choices:['A','B','C','D'], correct:'B', textChoices:['🍕 Pizza power','🔥 Fuel','🛞 Wheels','🧊 Ice']},
  {q:'What part of a car helps it steer left or right?', choices:['A','B','C','D'], correct:'B', textChoices:['🔧 Engine','🛞 Steering wheel','🪛 Screwdriver','🔋 Battery']},
  {q:'Which car brand uses a prancing horse as its logo?', choices:['A','B','C','D'], correct:'A', textChoices:['🐎 Ferrari','🦁 Peugeot','🐂 Lamborghini','🚗 Toyota']},
  {q:'What color is typically used for school buses in the US?', choices:['A','B','C','D'], correct:'C', textChoices:['🔵 Blue','🟩 Green','🟨 Yellow','🔴 Red']},
  {q:'What do you call a car with an open roof?', choices:['A','B','C','D'], correct:'C', textChoices:['🚙 Hatchback','🚘 Sedan','🏎️ Convertible','🚚 Van']}
];
let idx=0,score=0;
const questionEl=document.getElementById('question');
const qCount=document.getElementById('questionCount');
const feedback=document.getElementById('feedback');
const scoreEl=document.getElementById('score');
const ansButtons=document.querySelectorAll('.ans');
function render(){
  const cur=QUESTIONS[idx];
  qCount.textContent=`Question ${idx+1} / ${QUESTIONS.length}`;
  questionEl.textContent=cur.q;
  ansButtons.forEach((b,i)=>{b.textContent=`${cur.choices[i]}) ${cur.textChoices[i]}`; b.disabled=false});
  feedback.textContent='';
}
ansButtons.forEach(b=>b.addEventListener('click',e=>{
  const choice=e.currentTarget.getAttribute('data-choice');
  const cur=QUESTIONS[idx];
  ansButtons.forEach(bb=>bb.disabled=true);
  if(choice===cur.correct){
    feedback.textContent='BOOOOM 💥 You got it!! SUPER BRAIN 🧠🔥';
    feedback.className='feedback correct';
    score++;
    scoreEl.textContent=score;
  } else {
    feedback.textContent='Oops! 😜 Almost! The right answer was '+cur.correct+'.';
    feedback.className='feedback wrong';
  }
  idx++;
  setTimeout(()=>{
    if(idx<QUESTIONS.length){ render(); } else { finish(); }
  },1200);
}));
function finish(){
  questionEl.textContent='Game over!';
  qCount.textContent='';
  feedback.innerHTML=`Final score: ${score} / ${QUESTIONS.length}<br>Awesome job! Want to play again? Click Play Again.`;
}
document.getElementById('restart').addEventListener('click',()=>{idx=0;score=0;scoreEl.textContent=0;render();});
render();
