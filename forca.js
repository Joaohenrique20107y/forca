const btnComecar=document.querySelector("#comecar")
let erros=0
const palavras = ["açucena","advogado", "afta", "alambique", "alcachofra", "algarismo", "almanaque", "almofariz", "almoxarife", "alquimia", "altivez", "alvíssaras", "amendoim", "amnésia", "amplificar", "ampulheta", "ansioso", "aplaudir", "ascensão", "asterisco", "atlas", "balacobaco", "bandolim", "barulhento", "basquetebol", "batráquio", "beneficente", "berimbau", "bicarbonato", "brusquidão", "bugiganga", "bumerangue", "burocracia", "caatinga", "caboclo", "cacareco", "cacto", "cadarço", "cãibra", "calibrado", "camuflagem", "candelabro", "cassetete", "catalisador", "catequizar", "cérebro", "chamariz", "cicatriz", "cleptomaníaco", "coincidência", "companhia", "condescender", "consciente", "crepúsculo", "cronologia", "deglutir", "depredar", "destruído", "diapasão", "digladiar", "diretriz", "dobradiça", "ecossistema", "embaixador", "empecilho", "entretido", "entrevista", "envernizar", "enxaqueca", "enxerido", "escangalhado", "escaravelho", "escombro", "esculacho", "esfirra", "espinafre", "esplendor", "estapafúrdio", "estetoscópio", "exceção", "excêntrico", "excepcional", "faniquito", "fascículo", "flexível", "frustrado", "gargantilha", "glândula", "glicerina", "glorioso", "gnomo", "grampeador", "hamster", "helicóptero", "hemisfério", "herdeiro", "hermético", "hierárquico", "hieróglifo", "hipocrisia", "humanizar", "idolatrada", "imbróglio", "inexorável", "inflamado", "influência", "insignificância", "interruptor", "invertebrado", "iogurte", "irascível", "lantejoula", "licenciado", "losango", "madrasta", "magnético", "manteigueira", "marimbondo", "mesclar", "meteorologia", "mexerico", "micróbio", "microfone", "microscópio", "milionário", "mordaz", "nebulizador", "oscilação", "paralisado", "pedágio", "pernóstico", "perturbar", "piripaque", "plissado", "pneumático", "pneumonia", "poliomielite", "potiguar", "prescindir", "presságio", "privilégio", "prodígio", "prostração", "prurido", "psicanálise", "psicólogo", "quadriciclo", "quádruplo", "quinquilharia", "reciclar", "reflorescer", "reivindicar", "rescindir", "retrógrado", "retrovisor", "ritmo", "seborreia", "sensatez", "serelepe", "serpentina", "simplório", "simulacro", "sincrônico", "sobrevivente", "subsídio", "supérfluo", "suscetível", "termômetro", "torácico", "travesseiro", "trilogia", "universidade", "vangloriar", "vaporizador", "ventilador", "xilindró", "ziguezague", "ziquizira", "zodíaco", "zumbido"]
const boneco=[

`

+---+

|   |

     |

     |

     |

     |

=========`,

`

+---+

|   |

○   |

     |

     |

     |

=========`,

`

+---+

|   |

○   |

|   |

     |

     |

=========`,

`

+---+

|   |

○   |

/|   |

     |

     |

=========`,

`

+---+

|   |

○   |

/|\\  |

     |

     |

=========`,

`

+---+

|   |

○   |

/|\\  |

/    |

     |

=========`,

`

+---+

|   |

○   |

/|\\  |

/ \\  |

     |

=========`

]
const montarTabuleiro=palavra=>{
const ulLetras=document.querySelector(".tentativas")
ulLetras.innerHTML=""
for(let i=0;i<palavra.length;i++) ulLetras.innerHTML+="<li>_</li>"
}
const sortearPalavra=listaPalavras=>{
const totalPalavras=listaPalavras.length
const numSorteio=Math.floor(Math.random()*totalPalavras)
return listaPalavras[numSorteio]
}
const atualizarBoneco=()=>{
document.querySelector(".forca").innerHTML=`<pre>${boneco[erros]}</pre>`

}
let palavraSorteada=""
btnComecar.addEventListener("click",()=>
erros=0
atualizarBoneco()
palavraSorteada=sortearPalavra(palavras)
montarTabuleiro(palavraSorteada)
console.log(palavraSorteada)
})
const btnJogar=document.querySelector("#jogar")
btnJogar.addEventListener("click",()=>{
const letra=document.querySelector("#entrada").value
document.querySelector("#entrada").value=""
const liDoDOM=document.querySelectorAll(".tentativas li")
let acertou=false
for(let i=0;i<palavraSorteada.length;i++){
if(palavraSorteada[i].toUpperCase()==letra.toUpperCase()){
liDoDOM[i].innerHTML=letra.toUpperCase()
acertou=true
}
}
if(!acertou){
erros++
 atualizarBoneco()
if(erros>=boneco.length-1){
alert("Fim de jogo! A palavra era: "+palavraSorteada)
}
}
let venceu=true
liDoDOM.forEach(li=>{
     if(li.innerHTML=="_") venceu=false
})
if(venceu) alert("Você venceu!")
})

