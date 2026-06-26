let produtos = [];
let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

async function carregarProdutos() {
    try {
        const res = await fetch('./api/api_produtos');
        console.log("Leu o Banco!!" + produtos);
        produtos = await res.json();
    } catch (e) {
        
        produtos = [
            {id: 1, imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsmWzkagzZ7FAS7PyTG90bzxlI1s0FjPbC6bRnHQdMPl91CAQUhXzC94w&s=10", nome: "GTA 6 - Pré-venda", preco: 999999.99, categoria: "Jogos"},
            {id: 2, imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/8/80/Grand_Theft_Auto_V_capa.png/250px-Grand_Theft_Auto_V_capa.png", nome: "GTA 5", preco: 149.99, categoria: "Jogos"},
            {id: 3, imagem: "https://upload.wikimedia.org/wikipedia/pt/thumb/9/91/Grand_Theft_Auto_IV_capa.png/330px-Grand_Theft_Auto_IV_capa.png", nome: "GTA 4", preco: 99.99, categoria: "Jogos"},
            {id: 4, imagem: "https://upload.wikimedia.org/wikipedia/pt/6/68/Grand_Theft_Auto_Vice_City_capa.png", nome: "GTA Vice City", preco: 67.99, categoria: "Jogos"}
        ];
    }
    renderizarProdutos(produtos);
}

function renderizarProdutos(lista) {
    const grid = document.getElementById('grid-produtos');
    grid.innerHTML = '';
    
    lista.forEach(p => {
        const div = document.createElement('div');
        div.className = 'card bg-white border rounded-3xl overflow-hidden';
        div.innerHTML = `
        <img src="${p.imagem}" alt="${p.nome}" class="h-100 w-full object-cover bg-slate-100">
            <div class="p-5">
                <h3 class="font-semibold text-lg">${p.nome}</h3>
                <p class="text-emerald-600">${p.categoria}</p>
                <p class="text-2xl font-bold mt-2">R$ ${p.preco}</p>
                <button onclick="adicionarAoCarrinho(${p.id})" 
                        class="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-2xl">
                    Adicionar
                </button>
            </div>
        `;
        grid.appendChild(div);
    });
}

function adicionarAoCarrinho(id) {
    const produto = produtos.find(p => p.id === id);
    carrinho.push(produto);
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
    document.getElementById('contador').textContent = carrinho.length;
    alert(`${produto.nome} adicionado!`);
}

function filtrarProdutos() {
    const termo = document.getElementById('busca').value.toLowerCase();
    const filtrados = produtos.filter(p =>
        p.nome.toLowerCase().includes(termo) ||
        p.categoria.toLowerCase().includes(termo)
    );
    renderizarProdutos(filtrados);
}

function mostrarCarrinho() {
    alert('Carrinho tem ' + carrinho.length + ' itens. (Expansão na próxima aula)');
}

// Inicializar
carregarProdutos();