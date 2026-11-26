const S={Code:"Building problem-solving skills one program at a time. Add the languages you use.",Web:"Learning HTML, CSS and JavaScript to build things people can open and use.",AI:"Exploring how intelligent systems work and how to use them well.",Hardware:"Experimenting with Arduino Uno and electronics to make code do something in the real world."};
const chips=document.getElementById("chips"),info=document.getElementById("skinfo");
function pick(k){[...chips.children].forEach(c=>c.classList.toggle("on",c.textContent===k));info.innerHTML="<h3>"+k+"</h3><p class='mut' style='margin:0'>"+S[k]+"</p>"}
Object.keys(S).forEach(k=>{const b=document.createElement("button");b.className="chip";b.textContent=k;b.onclick=()=>pick(k);chips.appendChild(b)});
pick("Code");
const R=document.documentElement,tg=document.getElementById("tg");
tg.onclick=()=>{const dark=(R.dataset.theme||(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"))==="dark";R.dataset.theme=dark?"light":"dark"};
const M={h:"....",e:".",l:".-..",o:"---"};
document.getElementById("mw").innerHTML=[..."HELLO"].map(c=>"<div class='mt'><b>"+c+"</b><i>"+M[c.toLowerCase()].replace(/\./g,"·").replace(/-/g,"—")+"</i></div>").join("");
const ap=document.getElementById("ap"),am=document.getElementById("am");
document.getElementById("ab").onclick=()=>{ap.hidden=!ap.hidden};
const A={about:"Tirth is a 19-year-old AIML student who loves cricket and BGMI, and is curious about building new things.",projects:"Morse Code Communication Machine on Arduino Uno, built with Jevin. More coming soon.",contact:"Email tirthkakrecha@gmail.com, call +91 93166 99302, or use the Contact section."};
ap.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{am.textContent=A[b.dataset.q]});
const ld=document.getElementById('ld'),ln=document.getElementById('ln');let n=0;const t=setInterval(()=>{n+=5;ln.textContent=n+'%';if(n>=100){clearInterval(t);ld.classList.add('x')}},40);
const bar=document.getElementById("bar");addEventListener("scroll",()=>{const h=document.documentElement;bar.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight||1)*100)+"%"},{passive:true});
const out=document.getElementById("out"),cmd=document.getElementById("cmd");
const C={help:"Commands: about, skills, projects, email, phone, hobbies, contact, clear",about:"Tirth Kankrecha, 19. AIML student, curious about technology and building new things.",skills:"Code, Web, AI, Hardware",projects:"Morse Code Communication Machine (Arduino Uno). Built together with Jevin.",email:"tirthkakrecha@gmail.com",phone:"+91 93166 99302",hobbies:"Cricket and BGMI",contact:"Use the Contact section to send me an email."};
cmd.addEventListener("keydown",e=>{if(e.key!=="Enter")return;const v=cmd.value.trim().toLowerCase();cmd.value="";if(v==="clear"){out.textContent="";return}
out.textContent+="> "+v+"\n"+(C[v]||(v?"Command not found. Type help.":""))+"\n"});

(()=>{if(!matchMedia("(pointer:fine)").matches||matchMedia("(prefers-reduced-motion:reduce)").matches)return;
const cg=document.getElementById("cg"),cd=document.getElementById("cd"),fr=document.querySelector(".frame"),fl=[...document.querySelectorAll(".fl")];
let x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
addEventListener("mousemove",e=>{tx=e.clientX;ty=e.clientY;document.body.classList.add("mv");
const fx=tx/innerWidth-.5,fy=ty/innerHeight-.5;
if(fr)fr.style.transform="perspective(900px) rotateY("+fx*12+"deg) rotateX("+(-fy*12)+"deg)";
fl.forEach((f,i)=>{f.style.translate=(-fx*(16+i*10))+"px "+(-fy*(16+i*10))+"px"})},{passive:true});
document.addEventListener("mouseover",e=>cd.classList.toggle("h",!!e.target.closest("a,button,summary,.chip,input")));
document.addEventListener("mouseleave",()=>document.body.classList.remove("mv"));
(function loop(){x+=(tx-x)*.1;y+=(ty-y)*.1;cg.style.transform="translate("+(x-200)+"px,"+(y-200)+"px)";cd.style.transform="translate("+tx+"px,"+ty+"px)";requestAnimationFrame(loop)})();
})();
