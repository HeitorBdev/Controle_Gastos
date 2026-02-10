// Funções utilitárias
const obterElemento = (id) => document.getElementById(id);  // Função para obter um elemento do DOM pelo seu ID, simplificando o processo de seleção de elementos na página e melhorando a legibilidade do código ao permitir que os desenvolvedores usem uma função mais curta e intuitiva para acessar elementos do DOM.
const formatarValor = (valor) => valor.toFixed(2).replace('.', ',');  // Função para formatar um valor numérico para exibição, convertendo o número para uma string com duas casas decimais e substituindo o ponto decimal por uma vírgula, seguindo a convenção de formatação de números em muitos países, especialmente em contextos financeiros, onde a vírgula é usada como separador decimal.


// Funções Puras
export const valorNegativo = (valor) => valor < 0;  // Função para verificar se um valor é negativo, retornando true se o valor for menor que zero e false caso contrário, facilitando a validação de entradas do usuário ou cálculos relacionados a gastos, onde valores negativos podem indicar despesas ou reduções no orçamento.

export const atualizarExibicao = (gastosPorCategoria) => {

    const categorias = gastosPorCategoria.categorias;  // Obtém a lista de categorias a partir do objeto gastosPorCategoria, permitindo que a função acesse as categorias e seus valores para atualizar a exibição na interface do usuário.

    categorias.forEach(({nome, valor}) => { // Itera sobre cada categoria utilizando o método forEach, onde para cada categoria, as propriedades nome e valor são extraídas usando destructuring assignment, permitindo que a função acesse diretamente o nome e o valor de cada categoria para atualizar a exibição de forma clara e eficiente.
        const elementoCategoria = obterElemento(nome);  // Obtém o elemento do DOM correspondente ao nome da categoria utilizando a função obterElemento, permitindo que a função atualize o conteúdo desse elemento com o valor formatado da categoria.
        elementoCategoria.textContent = `${nome}: R$ ${formatarValor(valor)}`;  // Atualiza o texto do elemento da categoria para exibir o nome da categoria seguido do valor formatado, proporcionando uma exibição clara e informativa dos gastos por categoria na interface do usuário.
    })

    const elementoTotal = obterElemento('Total');  // Obtém o elemento do DOM com o ID 'total' utilizando a função obterElemento, permitindo que a função atualize o conteúdo desse elemento com o valor total formatado dos gastos.
    elementoTotal.textContent = `Total: R$ ${formatarValor(gastosPorCategoria.obterTotal())}`;  // Atualiza o texto do elemento total para exibir o valor total formatado dos gastos, utilizando o método obterTotal do objeto gastosPorCategoria para calcular o total e a função formatarValor para formatar esse valor para exibição, proporcionando uma visão clara e atualizada do total de gastos na interface do usuário.

}