// ELEMENTOS

const html = document.querySelector('html');

// BOTÕES

const focoBt = document.querySelector('.app__card-button--foco');
const curtoBt = document.querySelector('.app__card-button--curto');
const longoBt = document.querySelector('.app__card-button--longo');
const botaoIniciar = document.querySelector('.app__card-primary-button');
const botoes = document.querySelectorAll('.app__card-button');
const startPauseBt = document.querySelector('#start-pause');
const comecarPausarBt = document.querySelector('#start-pause span');
const comecarPausarBtIcone = document.querySelector('.app__card-primary-butto-icon');


// HEADER

const banner = document.querySelector('.app__image');
const titulo = document.querySelector('.app__title');
const displayTempo = document.querySelector('#timer');

//CONTADOR - PARTE 1 

const tempos = {
    foco: 1500,
    'descanso-curto': 300,
    'descanso-longo': 900
};

let contextoAtual = 'foco';
let intervaloId = null;


// SONS

const musicaFocoInput = document.querySelector('#alternar-musica');

const musica = new Audio('sons/luna-rise-part-one.mp3');
const audioPlay = new Audio('sons/play.wav');
const audioPause = new Audio('sons/pause.mp3');
const audioTempofinalizado = new Audio('sons/beep.mp3');

musicaFocoInput.addEventListener('change', () => {
    if (musica.paused) {
        musica.play();
    } else {
        musica.pause();
    }
});


// EVENTOS DOS CONTEXTOS

focoBt.addEventListener('click', () => {
    contextoAtual = 'foco';
    alterarContexto('foco');
    mostrarCronometro();
});

curtoBt.addEventListener('click', () => {
    contextoAtual = 'descanso-curto';
    alterarContexto('descanso-curto');
    mostrarCronometro();
});

longoBt.addEventListener('click', () => {
    contextoAtual = 'descanso-longo';
    alterarContexto('descanso-longo');
    mostrarCronometro();
});


// FUNÇÃO PARA ALTERAR O CONTEXTO

function alterarContexto(contexto) {

    botoes.forEach((botao) => {
        botao.classList.remove('active');
    });

    if (contexto === 'foco') {
        focoBt.classList.add('active');

    } else if (contexto === 'descanso-curto') {
        curtoBt.classList.add('active');

    } else if (contexto === 'descanso-longo') {
        longoBt.classList.add('active');
    }

    html.setAttribute('data-contexto', contexto);
    banner.setAttribute('src', `./imagens/${contexto}.png`);


    switch (contexto) {

        case 'foco':
            titulo.innerHTML = `
                Otimize sua produtividade,<br>
                <strong class="app__title-strong">
                    mergulhe no que importa.
                </strong>
            `;
            break;

        case 'descanso-curto':
            titulo.innerHTML = `
                Que tal dar uma respirada?<br>
                <strong class="app__title-strong">
                    Faça uma pausa curta.
                </strong>
            `;
            break;

        case 'descanso-longo':
            titulo.innerHTML = `
                Hora de voltar à superfície.<br>
                <strong class="app__title-strong">
                    Faça uma pausa longa.
                </strong>
            `;
            break;

        default:
            console.log('Contexto não reconhecido:', contexto);
    }
}


// CONTAGEM REGRESSIVA

const contagemRegressiva = () => {

    // Quando chegar a zero
    if (tempos[contextoAtual] <= 0) {
        audioTempofinalizado.play();
        zerar();
        //alert('Tempo Finalizado!');
        return;
    }

    tempos[contextoAtual] -= 1;

    mostrarCronometro();

    console.log('Temporizador:', tempos[contextoAtual]);
};


// INICIAR / PAUSAR

startPauseBt.addEventListener('click', iniciarOuPausar);

function iniciarOuPausar() {
    if (intervaloId) {
        zerar();
        audioPause.play();
        return;
    }

    audioPlay.play();

    comecarPausarBt.textContent = "Pausar";
    comecarPausarBtIcone.setAttribute('src', `imagens/pause.png`);

    intervaloId = setInterval(contagemRegressiva, 1000);
}


// PARAR TIMER

function zerar() {
    clearInterval(intervaloId);
    intervaloId = null;

    comecarPausarBt.textContent = "Começar";
    comecarPausarBtIcone.setAttribute('src', `imagens/play_arrow.png`);
}


// MOSTRAR TEMPO INICIAL

function mostrarCronometro() {
    const tempo = tempos[contextoAtual];

    const minutos = Math.floor(tempo / 60);
    const segundos = tempo % 60;

    displayTempo.textContent =
        `${String(minutos).padStart(2, '0')}:${String(segundos).padStart(2, '0')}`;
}

mostrarCronometro();
