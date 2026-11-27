const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
{
    enunciado: "Dexter é um perito forense, ele é muito inteligente, mas tem um grande problema de comunicação e esconde segredos. Você é o mentalista e sabe que Dexter esconde algo. Você começa a investigá-lo ou apenas o observa?",
    alternativas: [
        {
        texto:"Investigâ-lo. Dexter responde as perguntas, mas fica desconfortável, porém não demonstra.",
        afirmacao:"afirmacao"
        },
        {
        texto:"Observâ-lo. Dexter percebe e fica desconfortável e se retira do local.",
        afirmacao:"afirmacao"

        }
    ]
},
        {
    enunciado: "Vocês estão trabalhando no caso do açogueiro de Bay Harbour, e o suspeito é supostamente alguém da delegacia. Devido ao comportamento evidentemente estranho de Dexter, você decide perguntar algo a ele. O que você pergunta?",
    alternativas: [
        {
        texto:"Você tem algum palpite de quem possa ser? Dexter apenas nega sem prolongar a conversa e os dois ficam se encarando.",
        afirmacao:"afirmacao"
        },
        {
        texto:"Você é o açogueiro de Bay Harbour? Dexter pensa um pouco e nega, com uma cara de tacho.",
        afirmacao:"afirmacao"

        }
    ]
},

{
    enunciado: "Vocês imediantamente recebem um alerta de corpo encontrado. Vocês vão ao local(um caminhão) e começam analisar o corpo. Dexter faz uma análise rápida, e então você tem a escolha de perguntar algo. O que você faria?",
    alternativas: [
        {
        texto:"Se você fosse o assassino, esconderia o corpo aqui? Não, é um lugar muito fácil.",
        afirmacao:"afirmacao"
        },
        {
        texto:"'Uau, que lugar interessante'. 'Ele apenas concorda.'",
        afirmacao:"afirmacao"

        }
    ]
},

{
    enunciado: "Durante a investigação, você percebe que Dexter está sempre um passo à frente da equipe. Ele parece saber detalhes que ainda não foram revelados. Você decide confrontá-lo. O que faz?",
    alternativas: [
        {
        texto:"Você parece saber bastante sobre esse assassino, Dexter. Como consegue chegar a essas conclusões tão rápido? Ele responde calmamente, mas desvia o olhar por alguns segundos.",
        afirmacao:"afirmacao"
        },
        {
        texto:"Você está escondendo alguma coisa de nós? Dexter solta uma pequena risada desconfortável e pergunta por que você acha isso.",
        afirmacao:"afirmacao"

        }
    ]
},

{
    enunciado: "Após horas de investigação, você encontra uma evidência que parece ligar Dexter ao Açougueiro de Bay Harbor. Você não tem provas suficientes para acusá-lo, mas precisa testar sua reação. O que faz?",
    alternativas: [
        {
        texto:"Comenta que a polícia está muito próxima de descobrir a identidade do assassino. Dexter mantém a expressão neutra, mas seus dedos começam a se movimentar nervosamente.",
        afirmacao:"afirmacao"
        },
        {
        texto:"Menciona que uma das evidências aponta diretamente para alguém da equipe. Dexter fica em silêncio por alguns segundos e pergunta se você tem certeza disso.",
        afirmacao:"afirmacao"

        }
    ]
},
       
]

let atual = 0;
let perguntaAtual;
let historiaFinal = "";


function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = ""
    mostraAlternativas();
}

function mostraAlternativas(){
    for(const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada){
    const afirmacoes = opcaoSelecionada.afirmacoes;
    historiaFinal = afirmacoes;
    atual++;
    mostraPergunta();
}



function mostraResultado() {
    caixaPerguntas.textContent = "Após analisar cada comportamento, reação e contradição de Dexter, você finalmente consegue juntar as peças. Todas as pistas apontam para uma única conclusão: Dexter Morgan é o Açougueiro de Bay Harbor. Você o confronta em particular, revelando que já sabe a verdade. Pela primeira vez, Dexter parece não ter uma resposta preparada. Ele permanece em silêncio, observando você cuidadosamente, tentando descobrir o quanto realmente sabe. Você percebe que está diante de alguém muito mais perigoso do que imaginava. Agora, a decisão está em suas mãos: entregar Dexter à polícia e revelar sua verdadeira identidade ou guardar o segredo e deixar que ele continue vivendo sua vida dupla. Mas uma coisa é certa: Dexter sabe que você descobriu demais. E talvez você tenha acabado de se tornar a próxima pessoa a ser observada por ele.";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}



mostraPergunta();