const player = document.getElementById('player');
const obstacle = document.getElementById('obstacle');
const item = document.getElementById('item');
const scoreDisplay = document.getElementById('score');
const gameOverScreen = document.getElementById('game-over-screen');

let score = 0;
let isAlive = true;

// Função para fazer o personagem pular
function jump() {
    if (!player.classList.contains('jump') && isAlive) {
        player.classList.add('jump');

        setTimeout(() => {
            player.classList.remove('jump');
        }, 500);
    }
}

// Escuta a tecla Espaço ou clique na tela para pular
document.addEventListener('keydown', (event) => {
    if (event.code === 'Space') {
        jump();
    }
});

document.addEventListener('touchstart', jump);

// Loop principal do jogo para checar colisões
const gameLoop = setInterval(() => {
    if (!isAlive) return;

    // Posições atuais dos elementos
    const playerBottom = parseInt(window.getComputedStyle(player).getPropertyValue('bottom'));
    const obstacleLeft = obstacle.offsetLeft;
    const itemLeft = item.offsetLeft;
    const itemBottom = parseInt(window.getComputedStyle(item).getPropertyValue('bottom'));

    // 1. Detecção de Colisão com o Obstáculo (Game Over)
    // Se o obstáculo estiver na posição X do jogador e o jogador não estiver alto o suficiente
    if (obstacleLeft > 80 && obstacleLeft < 130 && playerBottom <= 80) {
        endGame();
    }

    // 2. Detecção de Coleta do Item Sustentável (+10 Pontos)
    if (itemLeft > 80 && itemLeft < 130 && playerBottom >= 100 && playerBottom <= 160) {
        score += 10;
        scoreDisplay.textContent = score;
        // Move o item para fora da tela temporariamente para simular que foi coletado
        item.style.right = '-100px'; 
    }

}, 10);

function endGame() {
    isAlive = false;
    obstacle.style.animation = 'none';
    item.style.animation = 'none';
    gameOverScreen.classList.remove('hidden');
}

function resetGame() {
    isAlive = true;
    score = 0;
    scoreDisplay.textContent = score;
    gameOverScreen.classList.add('hidden');
    
    // Reinicia as animações
    obstacle.style.animation = '';
    item.style.animation = '';
    
    // Força o reset de posição dos elementos nas animações do CSS
    obstacle.style.right = '-40px';
    item.style.right = '-30px';
}