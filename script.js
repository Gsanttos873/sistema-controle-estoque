const form = document.getElementById('produtoForm');
const lista = document.getElementById('listaProdutos');
const totalProdutos = document.getElementById('totalProdutos');
const valorTotal = document.getElementById('valorTotal');

let produtos =
JSON.parse(localStorage.getItem('produtos')) || [];

renderizar();

form.addEventListener('submit', function(e){

    e.preventDefault();

    const produto = {
        nome: document.getElementById('nome').value,
        categoria: document.getElementById('categoria').value,
        quantidade: Number(document.getElementById('quantidade').value),
        preco: Number(document.getElementById('preco').value)
    };

    produtos.push(produto);

    salvarDados();

    form.reset();

});

function renderizar(){

    lista.innerHTML = '';

    let totalItens = 0;
    let totalValor = 0;

    produtos.forEach((produto, index) => {

        totalItens += produto.quantidade;
        totalValor += produto.quantidade * produto.preco;

        lista.innerHTML += `
        <tr>
            <td>${produto.nome}</td>
            <td>${produto.categoria}</td>
            <td>${produto.quantidade}</td>
            <td>R$ ${produto.preco.toFixed(2)}</td>
            <td>
                <button class="excluir" onclick="removerProduto(${index})">
                    Excluir
                </button>
            </td>
        </tr>
        `;
    });

    totalProdutos.textContent = totalItens;

    valorTotal.textContent =
        totalValor.toLocaleString('pt-BR', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
}

function removerProduto(index){

    produtos.splice(index, 1);

    salvarDados();

}

function salvarDados(){

    localStorage.setItem(
        'produtos',
        JSON.stringify(produtos)
    );

    renderizar();

}