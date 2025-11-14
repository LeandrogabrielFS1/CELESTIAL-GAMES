// Menu hambúrguer
const menuIcon = document.getElementById('icone__menu');
const menu = document.getElementById('menu');

menuIcon.addEventListener('click', () => {
    menu.classList.toggle('aberto');
});

// Carrossel
const carrossel = document.getElementById('carrossel');
const imagens = document.querySelector('.carrossel__imagens');
const botoes = document.querySelectorAll('.carrossel__botoes');
const paginacao = document.getElementById('paginacao');

let indiceAtual = 0;
const totalImagens = document.querySelectorAll('.carrossel__imagem').length;

// Cria pontos de paginação
for (let i = 0; i < totalImagens; i++) {
    const ponto = document.createElement('span');
    ponto.addEventListener('click', () => mostrarImagem(i));
    paginacao.appendChild(ponto);
}

function mostrarImagem(indice) {
    indiceAtual = indice;
    imagens.style.transform = `translateX(-${indice * 100}%)`;
    atualizarPaginacao();
}

function atualizarPaginacao() {
    const pontos = paginacao.querySelectorAll('span');
    pontos.forEach((ponto, i) => {
        ponto.classList.toggle('ativo', i === indiceAtual);
    });
}

botoes[0].addEventListener('click', () => { // Esquerdo
    indiceAtual = (indiceAtual > 0) ? indiceAtual - 1 : totalImagens - 1;
    mostrarImagem(indiceAtual);
});

botoes[1].addEventListener('click', () => { // Direito
    indiceAtual = (indiceAtual < totalImagens - 1) ? indiceAtual + 1 : 0;
    mostrarImagem(indiceAtual);
});

// Auto-play (opcional, a cada 5 segundos)
setInterval(() => {
    indiceAtual = (indiceAtual < totalImagens - 1) ? indiceAtual + 1 : 0;
    mostrarImagem(indiceAtual);
}, 5000);

// Inicializa
mostrarImagem(0);