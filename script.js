// Pega o botão que dispara a conquista secreta
const botaoConquista = document.getElementById("btn-conquista");

// Pega o modal e o botão de fechar
const modalConquista = document.getElementById("modal-conquista");
const botaoFechar = document.getElementById("fechar-modal");

// Ícones usados na animação simples quando o modal abre
const iconesCelebracao = ["✨", "🚀", "💻", "🎉", "⭐"];

// Cria elementos visuais caindo na tela por alguns segundos
function dispararAnimacaoCelebracao() {
  for (let i = 0; i < 18; i++) {
    const particula = document.createElement("span");
    particula.classList.add("particula-animada");
    particula.textContent = iconesCelebracao[i % iconesCelebracao.length];
    particula.style.left = `${(i * 5.5) % 96}%`;
    particula.style.animationDelay = `${(i % 6) * 0.12}s`;

    document.body.appendChild(particula);

    // Remove o elemento após 2,4s para manter a página leve
    setTimeout(() => {
      particula.remove();
    }, 2400);
  }
}

// Abre o modal removendo a classe "oculto" e roda a animação
function abrirConquista() {
  modalConquista.classList.remove("oculto");
  dispararAnimacaoCelebracao();
}

// Fecha o modal adicionando a classe "oculto"
function fecharConquista() {
  modalConquista.classList.add("oculto");
}

botaoConquista.addEventListener("click", abrirConquista);
botaoFechar.addEventListener("click", fecharConquista);

// Permite fechar clicando na área escura fora da caixa do modal
modalConquista.addEventListener("click", (evento) => {
  if (evento.target === modalConquista) {
    fecharConquista();
  }
});