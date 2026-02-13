// Poem lines
let lines = [
  "Roses are red, violets are blue 💌",
  "Every beat of my heart says I love you 💖",
  "With you my world feels bright and new ✨",
  "With you, life makes me so happy 🥰",
  "Every moment is magic when I’m with you 🥰",
  "This Valentine’s I just want to say 💗",
  "Forever and always, will you stay? 💞"
];

let index = 0;

// Start Poem
function startPoem(){
  document.getElementById("popup1").classList.remove("show");
  document.getElementById("poemBox").classList.add("show");
  showLine();
}

function showLine(){
  const text = lines[index];
  const poemText = document.getElementById("poemText");
  poemText.innerHTML = "";
  let i=0;

  const typing = setInterval(()=>{
    if(i<text.length){
      poemText.innerHTML += text[i]===" "?"&nbsp;":text[i];
      i++;
    } else {
      clearInterval(typing);
      index++;
      // Add 1.5s delay between lines
      setTimeout(()=>{
        if(index<lines.length){ showLine(); }
        else { document.getElementById("yesBtn").style.display="inline-block";
               document.getElementById("noBtn").style.display="inline-block"; }
      },1500);
    }
  },80); // slower typing
  blinkCursor();
}

function blinkCursor(){
  const cursor = document.getElementById("cursor");
  cursor.style.display = "inline";
  let visible=true;
  const blink = setInterval(()=>{ cursor.style.opacity = visible?0:1; visible=!visible; },500);
  setTimeout(()=> clearInterval(blink), lines.length*1500+5000);
}

// Yes Click
function finalYes(){
  document.getElementById("poemBox").classList.remove("show");
  showHeartBox();
}

// No Click
function finalNo(){
  document.getElementById("poemBox").classList.remove("show");
  alert("I respect your feelings 😔💖");
}

// Heart / Confetti Reveal + Mini Game
// Heart / Confetti Reveal + Mini Game
function showHeartBox(){
  const box = document.getElementById("heartBox");
  box.classList.add("show");
  document.getElementById("valentineCartoon").style.display = "block";
  const giftMsg = document.getElementById("giftMsg");
  giftMsg.style.display = "none"; // hide initially

  for(let i=0;i<30;i++){
    setTimeout(()=>{
      let heart = document.createElement("div");
      heart.innerText = ["💖","💗","💌"][Math.floor(Math.random()*3)];
      heart.className = "heart";
      heart.style.left = Math.random()*100 + "vw";
      heart.style.fontSize = (Math.random()*25+15) + "px";

      // Make hearts clickable for gift reveal
      heart.onclick = ()=>{
        giftMsg.style.display = "block";
      }

      document.body.appendChild(heart);

      // Remove hearts after longer duration so clicks work
      setTimeout(()=>heart.remove(),15000);
    }, i*150);
  }
}

// Floating hearts continuously (decorative)
setInterval(()=>{
  let heart = document.createElement("div");
  heart.innerText = ["💖","💗","💌"][Math.floor(Math.random()*3)];
  heart.className = "heart";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.fontSize = (Math.random()*20+15) + "px";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),5000);
},700);


// Floating hearts continuously
setInterval(()=>{
  let heart = document.createElement("div");
  heart.innerText = ["💖","💗","💌"][Math.floor(Math.random()*3)];
  heart.className = "heart";
  heart.style.left = Math.random()*100+"vw";
  heart.style.fontSize = (Math.random()*20+15)+"px";
  document.body.appendChild(heart);
  setTimeout(()=>heart.remove(),5000);
},700);
