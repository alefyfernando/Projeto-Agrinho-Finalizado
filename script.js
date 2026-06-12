/* =========================
   TAMANHO DA FONTE
========================= */

let fontSize =
parseInt(localStorage.getItem("fontSize")) || 16;

document.documentElement.style.fontSize =
fontSize + "px";

function increaseFont(){

    fontSize += 2;

    document.documentElement.style.fontSize =
    fontSize + "px";

    localStorage.setItem(
        "fontSize",
        fontSize
    );

}

function decreaseFont(){

    if(fontSize > 12){

        fontSize -= 2;

        document.documentElement.style.fontSize =
        fontSize + "px";

        localStorage.setItem(
            "fontSize",
            fontSize
        );

    }

}

/* =========================
   TEMA ESCURO
========================= */

function toggleTheme(){

    document.body.classList.toggle(
        "dark-mode"
    );

    if(
        document.body.classList.contains(
            "dark-mode"
        )
    ){

        localStorage.setItem(
            "theme",
            "dark"
        );

    }else{

        localStorage.setItem(
            "theme",
            "light"
        );

    }

}

if(
    localStorage.getItem("theme")
    === "dark"
){

    document.body.classList.add(
        "dark-mode"
    );

}

/* =========================
   LEITOR DE TEXTO
========================= */

let speech = null;

function readPage(){

    speechSynthesis.cancel();

    const content =
    document.querySelector("main");

    if(!content) return;

    speech =
    new SpeechSynthesisUtterance(
        content.innerText
    );

    speech.lang = "pt-BR";
    speech.rate = 1;
    speech.pitch = 1;

    speechSynthesis.speak(speech);

}

function stopReading(){

    speechSynthesis.cancel();

}

/* =========================
   VOLTAR AO TOPO
========================= */

window.addEventListener(
    "scroll",
    () => {

        const btn =
        document.getElementById(
            "topBtn"
        );

        if(!btn) return;

        if(window.scrollY > 500){

            btn.style.display =
            "block";

        }else{

            btn.style.display =
            "none";

        }

    }
);

function goTop(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

}

/* =========================
   ANIMAÇÃO AO ROLAR
========================= */

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add(
"show"
);

}

});

},

{
threshold:0.15
}

);

document
.querySelectorAll(
".card,.content-card"
)
.forEach(el=>{

observer.observe(el);

});

/* =========================
   CONTADOR ANIMADO
========================= */

const counters =
document.querySelectorAll(
".counter"
);

counters.forEach(counter=>{

const update = ()=>{

const target =
+counter.getAttribute(
"data-target"
);

const current =
+counter.innerText;

const increment =
target / 100;

if(current < target){

counter.innerText =
Math.ceil(
current + increment
);

setTimeout(
update,
20
);

}else{

counter.innerText =
target;

}

};

update();

});