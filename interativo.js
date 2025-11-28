// 1. Seleciona os elementos HTML que vamos manipular
const inputTarefa = document.getElementById('nova-tarefa');
const botaoAdicionar = document.getElementById('adicionar-btn');
const listaItens = document.getElementById('lista-itens');

// 2. Função que adiciona o item e o botão de exclusão
function adicionarItem() {
    const novoItemTexto = inputTarefa.value.trim();

    if (novoItemTexto !== "") {
        
        // A. Cria um novo elemento de item de lista (<li>)
        const novoElementoLi = document.createElement('li');
        
        // B. Cria um elemento <span> para o texto do item (para separar do botão)
        const textoSpan = document.createElement('span');
        textoSpan.textContent = novoItemTexto;
        
        // C. Cria o botão de exclusão
        const botaoExcluir = document.createElement('button');
        botaoExcluir.textContent = ' ❌ Remover';
        botaoExcluir.className = 'botao-excluir';
        
        // D. Adiciona um "ouvinte de evento" ao botão de exclusão
        // Quando for clicado, ele chama a função removerItem
        botaoExcluir.addEventListener('click', removerItem);
        
        // E. Monta o item: <li> contém <span> e <button>
        novoElementoLi.appendChild(textoSpan);
        novoElementoLi.appendChild(botaoExcluir);

        // F. Adiciona o item montado à lista <ul>
        listaItens.appendChild(novoElementoLi);
        
        // G. Limpa e foca no campo de entrada
        inputTarefa.value = '';
        inputTarefa.focus();

    } else {
        alert("Por favor, digite um item antes de adicionar.");
    }
}

// 3. NOVA FUNÇÃO: Remove o item pai do botão que foi clicado
function removerItem(evento) {
    // evento.target é o botão que foi clicado.
    // .parentNode é o elemento pai, que neste caso é o <li>
    const itemParaRemover = evento.target.parentNode;
    
    // Remove o <li> da lista <ul>
    listaItens.removeChild(itemParaRemover);
    
    // Opcional: Você pode simplesmente usar:
    // itemParaRemover.remove(); 
}

// 4. Conecta as funções aos eventos
botaoAdicionar.addEventListener('click', adicionarItem);

// Opcional: Permite adicionar o item pressionando a tecla ENTER no campo de texto
inputTarefa.addEventListener('keypress', function(evento) {
    if (evento.key === 'Enter') {
        adicionarItem();
    }
});