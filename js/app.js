// Modularização do código utilizando ES6 Modules
import { categoria, gastosPorCategoria } from "./classes.js";
import { valorNegativo, atualizarExibicao } from "./utils.js";

// Função para atualizar a exibição das categorias e seus valores
const controleGastos = new gastosPorCategoria (
    new categoria("Alimentação"),
    new categoria("Transporte"),
    new categoria("Lazer"),
    new categoria("Outros")
)


// Manipulação do DOM para exibir as categorias e seus valores
const formulario = document.querySelector('form');

formulario.addEventListener('submit', (evento) => {
    // Prevenção do comportamento padrão do formulário para evitar que a página seja recarregada ao enviar o formulário, permitindo que o código JavaScript processe os dados do formulário e atualize a interface do usuário sem interrupções.
    evento.preventDefault();   // Previne o comportamento padrão do formulário, que é recarregar a página ao ser enviado, permitindo que o código JavaScript processe os dados do formulário e atualize a interface do usuário sem interrupções.

    const valorInformado = formulario.elements.valor.value;  // Obtém o valor informado pelo usuário a partir do campo de entrada do formulário, acessando o elemento com o nome "valor" e obtendo seu valor, armazenando-o na variável valorInformado para uso posterior no processamento do formulário.
    const categoriaInformada = formulario.elements.categoria.value;  // Obtém a categoria informada pelo usuário a partir do campo de seleção do formulário, acessando o elemento com o nome "categoria" e obtendo seu valor, armazenando-o na variável categoriaInformada para uso posterior no processamento do formulário.

    if (valorNegativo(valorInformado)) {  // Verifica se o valor informado é negativo utilizando a função valorNegativo, que retorna true se o valor for menor que zero e false caso contrário, permitindo que o código execute uma ação específica (como exibir uma mensagem de erro ou impedir o envio do formulário) quando um valor negativo for detectado.
        alert('Valor inválido! Por favor, insira um valor positivo.');  // Exibe um alerta para o usuário informando que o valor é inválido e solicitando que ele insira um valor positivo, fornecendo feedback imediato sobre a entrada incorreta e orientando o usuário a corrigir o erro antes de prosseguir.
        return;  // Interrompe a execução do código dentro do evento de submit, impedindo que o formulário seja enviado ou processado quando um valor negativo for detectado, garantindo que apenas valores válidos sejam aceitos e processados pelo sistema.
    }

    if (!categoriaInformada) {  // Verifica se nenhuma categoria foi informada pelo usuário, ou seja, se o valor da variável categoriaInformada é falso (null, undefined, ou uma string vazia), permitindo que o código execute uma ação específica (como exibir uma mensagem de erro ou impedir o envio do formulário) quando nenhuma categoria for selecionada.
        alert('Por favor, selecione uma categoria válida.');  // Exibe um alerta para o usuário solicitando que ele selecione uma categoria válida, fornecendo feedback imediato sobre a entrada incorreta e orientando o usuário a corrigir o erro antes de prosseguir.
        return;  // Interrompe a execução do código dentro do evento de submit, impedindo que o formulário seja enviado ou processado quando nenhuma categoria for selecionada, garantindo que apenas entradas válidas sejam aceitas e processadas pelo sistema.
    }

    const categoriaSelecionada = controleGastos.obterCategoriaPorNome(categoriaInformada);  // Obtém a categoria correspondente ao nome informado utilizando o método obterCategoriaPorNome da classe gastosPorCategoria, que provavelmente é definida em outro módulo ou parte do código, e armazena essa categoria na variável categoria para uso posterior no processamento do formulário, permitindo que o código acesse a categoria específica selecionada pelo usuário para atualizar seu valor.
    categoriaSelecionada.adicionarValor(valorInformado);  // Adiciona o valor informado à categoria correspondente utilizando o método adicionarValor da classe categoria, que provavelmente é definida em outro módulo ou parte do código, e passa o valor informado como argumento para esse método, permitindo que o código atualize o valor da categoria com base na entrada do usuário.
    
    atualizarExibicao(controleGastos);  // Atualiza a exibição das categorias e seus valores utilizando a função atualizarExibicao, que provavelmente é definida em outro módulo ou parte do código, permitindo que o código reflita as mudanças feitas nas categorias e no total na interface do usuário para manter as informações atualizadas e visíveis.
    formulario.reset();  // Reseta o formulário após o envio, limpando os campos de entrada e seleção para que o usuário possa inserir novos dados sem precisar manualmente limpar os campos, melhorando a experiência do usuário ao facilitar a entrada de múltiplos dados consecutivos.
})


// Altera entre temas claro e escuro
const botaoTema = document.getElementById('toggle-theme');
botaoTema.addEventListener('click', () => {
  document.body.classList.toggle('dark-theme');
  botaoTema.textContent = document.body.classList.contains('dark-theme') ? '🌞' : '🌙';
});