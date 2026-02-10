export class categoria{
    // Encapsulamento com campos privados
    #nome;       // Campo privado para o nome da categoria, o sinal # indica que é privado
    #valor;

    // Construtor para inicializar os campos privados
    constructor(nome){
        this.#nome = nome;     // Inicializa o campo privado #nome com o valor fornecido no construtor, permitindo que cada instância da classe categoria tenha um nome específico.
        this.#valor = 0;       // Inicializa o campo privado #valor com 0, indicando que o valor inicial da categoria é zero, e pode ser atualizado posteriormente utilizando o método adicionarValor.
    }

    // Método para obter o nome da categoria
    //obtendo metodo get para acessar o nome da categoria
    get valor(){
        return this.#valor;    // Método para obter o valor da categoria, permitindo que outras partes do código acessem o valor atual da categoria utilizando a sintaxe de propriedade (categoria.valor) em vez de chamar um método (categoria.getValor()), proporcionando uma interface mais limpa e intuitiva para acessar o valor da categoria.
    }
    get nome(){
        return this.#nome;     // Método para obter o nome da categoria, permitindo que outras partes do código acessem o nome da categoria utilizando a sintaxe de propriedade (categoria.nome) em vez de chamar um método (categoria.getNome()), proporcionando uma interface mais limpa e intuitiva para acessar o nome da categoria.
    }

    // Manipulação do valor da categoria
    // Método para adicionar um valor à categoria
    adicionarValor(valor){
        this.#valor += parseFloat(valor);  // Método para adicionar um valor à categoria, onde o valor fornecido é convertido para um número de ponto flutuante utilizando parseFloat e adicionado ao valor atual da categoria, permitindo que o valor da categoria seja atualizado dinamicamente com base nas entradas do usuário ou outras fontes de dados.
    }

}


export class gastosPorCategoria{
    #categorias; // Campo privado para armazenar as categorias

    // Construtor para inicializar o campo privado utilizando Rest Operator
    constructor(...categorias){
        this.#categorias = categorias;  // O Rest Operator (...) é usado para coletar um número indefinido de argumentos em um array, permitindo que o construtor aceite um número variável de categorias e as armazene no campo privado #categorias.
    }

    // Método para obter as categorias utilizando get
    get categorias(){
        return this.#categorias;  // Método para obter as categorias, permitindo que outras partes do código acessem a lista de categorias utilizando a sintaxe de propriedade (gastosPorCategoria.categorias) em vez de chamar um método (gastosPorCategoria.getCategorias()), proporcionando uma interface mais limpa e intuitiva para acessar as categorias armazenadas.
    }

    // Método para obter as categorias por nome utilizando o método find para encontrar a categoria correspondente
    obterCategoriaPorNome(nome){
        return this.#categorias.find(categoria => categoria.nome === nome);  //Esse método retorna a categoria correspondente ao nome fornecido utilizando o método find, onde a função de callback verifica se o nome da categoria é igual ao nome fornecido e retorna a categoria correspondente.
    }

    // Método para obter o total gasto somando os valores de todas as categorias utilizando o método reduce para somar os valores
    obterTotal(){
        return this.#categorias.reduce((totalGasto, categoria) => totalGasto + categoria.valor, 0);  // Esse método retorna o valor gasto somando os valores de todas as categorias utilizando o método reduce, onde o "totalGasto" é o acumulador que começa em 0 e a categoria é o elemento atual do array, e retorna a soma do totalGasto com o valor da categoria("categoria.valor").
    }
}
