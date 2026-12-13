import{spawn,confetti}from"./objects.js";import{beep}from"./audio.js";const events=[
["CAT APOCALYPSE","The cats have unionized. There are so many.",w=>{for(let i=0;i<24;i++)spawn(w,"cat");beep("cat")}],
["GRAVITY HAS LEFT","Gravity is on a snack break.",w=>{w.classList.toggle("invert");beep("boing")}],
["THE GREAT MIRROR","Reality has been flipped. Probably.",w=>{w.classList.toggle("mirror");beep("alert")}],
["CONFETTI SITUATION","Nobody knows where the confetti came from.",w=>{confetti(w,90);beep("win")}],
["PORTAL CONFUSION","The question mark is asking questions now.",w=>{for(let i=0;i<12;i++)spawn(w);beep("alert")}],
["WINDOWS? WHAT WINDOWS?","A completely imaginary update has arrived.",w=>{w.classList.add("party");setTimeout(()=>w.classList.remove("party"),5000);beep("win")}],
["DUCK INVASION","A committee of ducks has entered the chat.",w=>{for(let i=0;i<15;i++)spawn(w);beep("cat")}],
["WORD SALAD","The words are escaping. Catch absolutely none.",w=>{for(let i=0;i<18;i++)spawn(w);beep("boing")}],
["THE CLONING INCIDENT","One cat entered. The laws of mathematics resigned.",w=>{for(let i=0;i<35;i++)spawn(w,"cat");beep("cat")}],
["DISCO DIMENSION","The universe has discovered a questionable beat.",w=>{w.classList.toggle("disco");beep("win")}],
["TINY OBJECT THEORY","Everything has become suspiciously small.",w=>{w.classList.toggle("tiny-mode");beep("boing")}],
["BIG OBJECT THEORY","Everything is now taking up too much space.",w=>{w.classList.toggle("big-mode");beep("boing")}],
["THE TYPO STORM","The keyboard is typing with its elbows.",w=>{for(let i=0;i<26;i++)spawn(w,"word");beep("alert")}],
["MYSTERY COLOR","The color department has lost the plot.",w=>{w.classList.toggle("reverse-mode");beep("alert")}],
["THE FLOOR IS OPTIONAL","The floor has submitted a resignation letter.",w=>{w.classList.toggle("invert");confetti(w,35);beep("boing")}],
["PIGEON MEETING","Nobody knows who scheduled this meeting.",w=>{for(let i=0;i<18;i++)spawn(w);beep("cat")}]
];export function randomEvent(world){const e=events[Math.floor(Math.random()*events.length)];e[2](world);return{name:e[0],message:e[1]}}