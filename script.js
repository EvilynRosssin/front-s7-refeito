const form = document.getElementById('cadastroForm');
const mensagem = document.getElementById('mensagemSucesso');

form.addEventListener('submit', function(event) {
    // Impede o recarregamento da página
    event.preventDefault();

    // Captura os valores
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();

    // Validação básica (Desafio Extra)
    if (nome === '' || email === '') {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Exibe a mensagem na tela
    mensagem.classList.remove('hidden');

    // Limpa os campos (Desafio Extra)
    form.reset();

    // Opcional: Esconde a mensagem após 4 segundos
    setTimeout(() => {
        mensagem.classList.add('hidden');
    }, 4000);
});
