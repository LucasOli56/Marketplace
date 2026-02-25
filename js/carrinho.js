/* ============================================
   ELETRO STORE - GERENCIAMENTO DO CARRINHO
   ============================================ */

class Carrinho {
  constructor() {
    this.items = storage.get('carrinho') || [];
    this.init();
  }

  init() {
    this.render();
    this.attachEventListeners();
  }

  adicionar(produto) {
    const itemExistente = this.items.find(item => item.id === produto.id);

    if (itemExistente) {
      itemExistente.quantidade += produto.quantidade || 1;
    } else {
      this.items.push({
        ...produto,
        quantidade: produto.quantidade || 1
      });
    }

    this.salvar();
    this.render();
    showNotification(`${produto.nome} adicionado ao carrinho!`, 'success');
  }

  remover(id) {
    this.items = this.items.filter(item => item.id !== id);
    this.salvar();
    this.render();
    showNotification('Produto removido do carrinho', 'info');
  }

  atualizarQuantidade(id, quantidade) {
    const item = this.items.find(item => item.id === id);
    if (item) {
      if (quantidade <= 0) {
        this.remover(id);
      } else {
        item.quantidade = quantidade;
        this.salvar();
        this.render();
      }
    }
  }

  limpar() {
    this.items = [];
    this.salvar();
    this.render();
  }

  salvar() {
    storage.set('carrinho', this.items);
  }

  obterTotal() {
    return this.items.reduce((total, item) => {
      return total + (item.preco * item.quantidade);
    }, 0);
  }

  obterSubtotal() {
    return this.obterTotal();
  }

  obterImposto(percentual = 0.15) {
    return this.obterSubtotal() * percentual;
  }

  obterFrete(fixo = 15) {
    return this.items.length > 0 ? fixo : 0;
  }

  obterTotalComFrete() {
    return this.obterSubtotal() + this.obterFrete() + this.obterImposto();
  }

  obterQuantidadeTotal() {
    return this.items.reduce((total, item) => total + item.quantidade, 0);
  }

  render() {
    this.atualizarBadgeCarrinho();
    const container = document.querySelector('[data-carrinho-items]');
    if (!container) return;

    if (this.items.length === 0) {
      container.innerHTML = `
        <div class="text-center py-5">
          <p class="text-muted mb-3">Seu carrinho está vazio</p>
          <a href="produtos.html" class="btn btn-primary">Continuar Comprando</a>
        </div>
      `;
      this.atualizarResumo();
      return;
    }

    container.innerHTML = this.items.map(item => `
      <div class="card mb-3">
        <div class="card-body">
          <div class="grid-2" style="grid-template-columns: 150px 1fr auto;">
            <div>
              <img src="${item.imagem}" alt="${item.nome}" style="width: 100%; height: 150px; object-fit: cover; border-radius: 0.5rem;">
            </div>
            <div>
              <h5>${item.nome}</h5>
              <p class="text-muted mb-2">${item.descricao || 'Produto de qualidade'}</p>
              <p class="text-primary font-weight-bold">${formatCurrency(item.preco)}</p>
            </div>
            <div class="flex-col" style="align-items: flex-end;">
              <div class="flex" style="gap: 0.25rem;">
                <button class="btn btn-sm" onclick="carrinho.atualizarQuantidade(${item.id}, ${item.quantidade - 1})">−</button>
                <input type="number" value="${item.quantidade}" min="1" max="999" 
                       onchange="carrinho.atualizarQuantidade(${item.id}, this.value)"
                       style="width: 50px; text-align: center; border: 1px solid var(--border-color); border-radius: 0.25rem;">
                <button class="btn btn-sm" onclick="carrinho.atualizarQuantidade(${item.id}, ${item.quantidade + 1})">+</button>
              </div>
              <p class="mt-2"><strong>${formatCurrency(item.preco * item.quantidade)}</strong></p>
              <button class="btn btn-sm btn-danger mt-2" onclick="carrinho.remover(${item.id})">Remover</button>
            </div>
          </div>
        </div>
      </div>
    `).join('');

    this.atualizarResumo();
  }

  atualizarResumo() {
    const resumo = document.querySelector('[data-carrinho-resumo]');
    if (!resumo) return;

    const subtotal = this.obterSubtotal();
    const frete = this.obterFrete();
    const imposto = this.obterImposto();
    const total = this.obterTotalComFrete();

    resumo.innerHTML = `
      <div class="card">
        <div class="card-body">
          <h5 class="mb-3">Resumo do Pedido</h5>
          <div class="flex-between py-2" style="border-bottom: 1px solid var(--border-color);">
            <span>Subtotal:</span>
            <strong>${formatCurrency(subtotal)}</strong>
          </div>
          <div class="flex-between py-2" style="border-bottom: 1px solid var(--border-color);">
            <span>Frete:</span>
            <strong>${formatCurrency(frete)}</strong>
          </div>
          <div class="flex-between py-2" style="border-bottom: 1px solid var(--border-color);">
            <span>Impostos:</span>
            <strong>${formatCurrency(imposto)}</strong>
          </div>
          <div class="flex-between py-3" style="background-color: var(--light-bg); padding: 1rem; margin: 1rem -1.5rem -1.5rem; border-radius: 0 0 0.75rem 0.75rem;">
            <span style="font-size: 1.1rem; font-weight: bold;">Total:</span>
            <strong style="font-size: 1.3rem; color: var(--primary-color);">${formatCurrency(total)}</strong>
          </div>
          <button class="btn btn-primary w-100 mt-3" onclick="window.location.href='checkout.html'">
            Ir para Checkout
          </button>
          <button class="btn btn-outline w-100 mt-2" onclick="window.location.href='produtos.html'">
            Continuar Comprando
          </button>
        </div>
      </div>
    `;
  }

  atualizarBadgeCarrinho() {
    const badge = document.querySelector('.badge-count');
    if (badge) {
      const quantidade = this.obterQuantidadeTotal();
      badge.textContent = quantidade;
      badge.style.display = quantidade > 0 ? 'flex' : 'none';
    }
  }

  attachEventListeners() {
    const atualizarInputs = document.querySelectorAll('[data-quantidade-input]');
    atualizarInputs.forEach(input => {
      input.addEventListener('change', (e) => {
        const id = parseInt(e.target.dataset.id);
        const quantidade = parseInt(e.target.value);
        this.atualizarQuantidade(id, quantidade);
      });
    });
  }
}

// Instância global do carrinho
let carrinho;

document.addEventListener('DOMContentLoaded', () => {
  carrinho = new Carrinho();
});

// Função para adicionar produto ao carrinho (chamada de fora)
function adicionarAoCarrinho(id, nome, preco, imagem, quantidade = 1) {
  carrinho.adicionar({
    id,
    nome,
    preco: parseFloat(preco),
    imagem,
    descricao: 'Produto Eletro Store',
    quantidade: parseInt(quantidade)
  });
}
