let produtos = [];
let id = 1;

const form = document.getElementById('formProduto');
const lista = document.getElementById('listaProdutos');
const totalP = document.getElementById('totalProdutos');
const valorT = document.getElementById('valorTotal');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const preco = parseFloat(document.getElementById('preco').value);
    const qtd = parseInt(document.getElementById('quantidade').value);
    
    const produto = {
        id: id++,
        nome: nome,
        preco: preco,
        qtd: qtd,
        total: preco * qtd
    };
    
    produtos.push(produto);
    form.reset();
    atualizarTabela();
    
    alert('✅ Produto adicionado!');
});

function atualizarTabela() {
    lista.innerHTML = '';
    
    produtos.forEach(p => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${p.nome}</td>
            <td>R$ ${p.preco.toFixed(2)}</td>
            <td>${p.qtd}</td>
            <td>R$ ${p.total.toFixed(2)}</td>
            <td><button class="btn-excluir" onclick="excluir(${p.id})">🗑️</button></td>
        `;
        lista.appendChild(tr);
    });
    
    totalP.textContent = produtos.length;
    const totalGeral = produtos.reduce((s, p) => s + p.total, 0);
    valorT.textContent = totalGeral.toFixed(2);
}

function excluir(id) {
    produtos = produtos.filter(p => p.id !== id);
    atualizarTabela();
    alert('🗑️ Produto removido!');
}