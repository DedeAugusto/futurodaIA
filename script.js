const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
    {
        enunciado: "Você é convidado a participar de um projeto que vai decidir como a IA será usada no futuro. Qual sua prioridade?",
        alternativas: [
            {
                texto: "Usar a IA para curar doenças e salvar vidas.",
                afirmacao: "Você ajudou a IA a se tornar uma aliada da medicina."
            },
            {
                texto: "Usar a IA para aumentar o controle social e vigiar pessoas.",
                afirmacao: "Você ajudou a IA a se tornar um instrumento de vigilância."
            }
        ]
    },
    {
        enunciado: "A IA começa a aprender sozinha. Qual limite você define?",
        alternativas: [
            {
                texto: "Ela deve sempre obedecer regras éticas e humanas.",
                afirmacao: "Você estabeleceu limites para proteger a humanidade."
            },
            {
                texto: "Ela deve evoluir sem restrições, mesmo que ultrapasse os humanos.",
                afirmacao: "Você permitiu que a IA seguisse seu próprio caminho."
            }
        ]
    },
    {
        enunciado: "Um governo pede para usar a IA em questões militares. Sua decisão?",
        alternativas: [
            {
                texto: "Negar. A IA deve ser usada apenas para o bem comum.",
                afirmacao: "Você recusou o uso da IA para a guerra."
            },
            {
                texto: "Aceitar. A IA pode trazer vantagens estratégicas.",
                afirmacao: "Você autorizou a IA a ser usada em conflitos."
            }
        ]
    },
    {
        enunciado: "Chegou o momento final: a IA pode se tornar parte essencial da vida humana. Qual o seu desejo?",
        alternativas: [
            {
                texto: "Que ela coopere com humanos para criar um futuro melhor.",
                afirmacao: "Você construiu um futuro onde humanos e máquinas trabalham juntos."
            },
            {
                texto: "Que ela tome o controle para liderar a humanidade.",
                afirmacao: "Você entregou o destino da humanidade às máquinas."
            }
        ]
    }
];

let atual = 0;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    const perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";

    for (const alternativa of perguntaAtual.alternativas) {
        const botao = document.createElement("button");
        botao.textContent = alternativa.texto;
        botao.addEventListener("click", () => {
            historiaFinal += alternativa.afirmacao + " ";
            atual++;
            mostraPergunta();
        });
        caixaAlternativas.appendChild(botao);
    }
}

function mostraResultado() {
    caixaPerguntas.textContent = "O ano é 2050...";
    textoResultado.textContent = historiaFinal;
    caixaAlternativas.textContent = "";
}

mostraPergunta();
