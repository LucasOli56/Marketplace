/* ============================================
   ELETRO STORE - GERENCIAMENTO DE PRODUTOS
   ============================================ */

// Base de dados de produtos (para demonstração)
const produtosDatabase = [
  {
    id: 1,
    nome: 'Notebook Gamer',
    categoria: 'eletrônicos',
    preco: 3500.00,
    precoOriginal: 4200.00,
    rating: 4.5,
    reviews: 128,
    imagem: 'https://via.placeholder.com/300x300?text=Notebook+Gamer',
    descricao: 'Notebook de alta performance para jogos e trabalho',
    estoque: 15,
    especificacoes: {
      processador: 'Intel i9',
      memoria: '16GB RAM',
      armazenamento: '512GB SSD',
      tela: '15.6" 144Hz'
    },
    tags: ['gamer', 'Intel', 'ssd']
  },
  {
    id: 2,
    nome: 'Monitor 27" 4K',
    categoria: 'monitores',
    preco: 1200.00,
    precoOriginal: 1500.00,
    rating: 4.8,
    reviews: 95,
    imagem: 'https://via.placeholder.com/300x300?text=Monitor+4K',
    descricao: 'Monitor Ultra HD com cores perfeitas',
    estoque: 22,
    especificacoes: {
      resolucao: '3840x2160 4K',
      taxa_atualizacao: '60Hz',
      painel: 'IPS',
      porta: 'DisplayPort, HDMI'
    },
    tags: ['4k', '27 polegadas', 'IPS']
  },
  {
    id: 3,
    nome: 'Teclado Mecânico RGB',
    categoria: 'periféricos',
    preco: 450.00,
    precoOriginal: 600.00,
    rating: 4.6,
    reviews: 342,
    imagem: 'https://via.placeholder.com/300x300?text=Teclado+Mecânico',
    descricao: 'Teclado mecânico com iluminação RGB personalizável',
    estoque: 45,
    especificacoes: {
      tipo: 'Mecânico',
      switches: 'Blue Switch',
      iluminacao: 'RGB 16 milhões de cores',
      conexao: 'USB / Wireless'
    },
    tags: ['rgb', 'wireless', 'mecânico']
  },
  {
    id: 4,
    nome: 'Mouse Gamer Sem Fio',
    categoria: 'periféricos',
    preco: 250.00,
    precoOriginal: 350.00,
    rating: 4.4,
    reviews: 267,
    imagem: 'https://via.placeholder.com/300x300?text=Mouse+Gamer',
    descricao: 'Mouse com sensor de alta precisão e design ergonômico',
    estoque: 60,
    especificacoes: {
      sensor: '16000 DPI',
      botoes: '7 programáveis',
      bateria: '50 horas',
      peso: '95g'
    },
    tags: ['wireless', 'dpi-alto', 'ergonômico']
  },
  {
    id: 5,
    nome: 'Webcam 1080p Full HD',
    categoria: 'câmeras',
    preco: 320.00,
    precoOriginal: 450.00,
    rating: 4.3,
    reviews: 156,
    imagem: 'https://via.placeholder.com/300x300?text=Webcam+HD',
    descricao: 'Câmera Full HD com microfone integrado',
    estoque: 38,
    especificacoes: {
      resolucao: '1920x1080 Full HD',
      fps: '30fps',
      microphone: 'Integrado',
      foco: 'Automático'
    },
    tags: ['full-hd', 'streaming', 'meeting']
  },
  {
    id: 6,
    nome: 'Headset Gamer Wireless',
    categoria: 'áudio',
    preco: 550.00,
    precoOriginal: 750.00,
    rating: 4.7,
    reviews: 423,
    imagem: 'https://via.placeholder.com/300x300?text=Headset+Gamer',
    descricao: 'Headset 7.1 com cancelamento de ruído',
    estoque: 34,
    especificacoes: {
      som: 'Surround 7.1',
      microphone: 'Cancelamento de ruído',
      bateria: '30 horas',
      conexao: '2.4GHz Wireless'
    },
    tags: ['7.1', 'wireless', 'gamer']
  },
  {
    id: 7,
    nome: 'Mochila para Notebook',
    categoria: 'acessórios',
    preco: 180.00,
    precoOriginal: 250.00,
    rating: 4.5,
    reviews: 89,
    imagem: 'https://via.placeholder.com/300x300?text=Mochila+Notebook',
    descricao: 'Mochila resistente com vários compartimentos',
    estoque: 70,
    especificacoes: {
      capacidade: 'Até 17 polegadas',
      material: 'Polyester resistente',
      compartimentos: 'Múltiplos',
      garantia: '2 anos'
    },
    tags: ['mochila', '17 polegadas', 'resistente']
  },
  {
    id: 8,
    nome: 'Carregador Rápido 65W',
    categoria: 'acessórios',
    preco: 120.00,
    precoOriginal: 180.00,
    rating: 4.6,
    reviews: 512,
    imagem: 'https://via.placeholder.com/300x300?text=Carregador+65W',
    descricao: 'Carregador USB-C com carga rápida',
    estoque: 120,
    especificacoes: {
      potencia: '65W',
      portas: '2x USB-C',
      segurança: 'Proteção contra sobrecarga',
      velocidade: 'Carregamento até 50% em 30min'
    },
    tags: ['usb-c', 'rápido', '65w']
  },
  {
    id: 9,
    nome: 'SSD NVMe 1TB',
    categoria: 'armazenamento',
    preco: 480.00,
    precoOriginal: 650.00,
    rating: 4.8,
    reviews: 678,
    imagem: 'https://via.placeholder.com/300x300?text=SSD+NVMe',
    descricao: 'SSD NVMe M.2 com velocidade até 7GB/s',
    estoque: 50,
    especificacoes: {
      capacidade: '1TB',
      velocidade: 'até 7GB/s',
      interface: 'NVMe Gen4',
      garantia: '5 anos'
    },
    tags: ['1tb', 'gen4', 'rápido']
  },
  {
    id: 10,
    nome: 'Cooler Para Notebook',
    categoria: 'acessórios',
    preco: 150.00,
    precoOriginal: 220.00,
    rating: 4.4,
    reviews: 234,
    imagem: 'https://via.placeholder.com/300x300?text=Cooler+Notebook',
    descricao: 'Cooler externo com ventiladores silenciosos',
    estoque: 42,
    especificacoes: {
      ventiladores: '3x 120mm',
      ruido: '<30dB',
      compatibilidade: '10 até 17 polegadas',
      alimentacao: 'USB'
    },
    tags: ['refrigeração', 'silencioso', 'usb']
  },
  {
    id: 11,
    nome: 'Placa de Video RTX 4060',
    categoria: 'componentes',
    preco: 2200.00,
    precoOriginal: 2800.00,
    rating: 4.7,
    reviews: 456,
    imagem: 'https://via.placeholder.com/300x300?text=RTX+4060',
    descricao: 'Placa de vídeo NVIDIA RTX 4060 para jogos em 4K',
    estoque: 12,
    especificacoes: {
      memoria: '8GB GDDR6',
      interface: 'PCI Express 4.0',
      tamanho: 'Compact ATX',
      tdp: '70W'
    },
    tags: ['rtx', 'nvidia', 'gaming']
  },
  {
    id: 12,
    nome: 'Processador Intel i7 13700K',
    categoria: 'componentes',
    preco: 1800.00,
    precoOriginal: 2400.00,
    rating: 4.9,
    reviews: 789,
    imagem: 'https://via.placeholder.com/300x300?text=Intel+i7+13700K',
    descricao: 'Processador de alta performance para gaming e workstation',
    estoque: 18,
    especificacoes: {
      nucleos: '16 (8P + 8E)',
      threads: '24',
      frequencia: 'até 5.4GHz',
      socket: 'LGA1700'
    },
    tags: ['intel', 'i7', '13700k']
  }
];

class GerenciadorProdutos {
  constructor() {
    this.produtos = produtosDatabase;
    this.filtros = {
      categoria: null,
      precoMin: 0,
      precoMax: 10000,
      busca: '',
      ordenacao: 'relevancia'
    };
  }

  obterProdutos() {
    return this.produtos;
  }

  obterProduto(id) {
    return this.produtos.find(p => p.id === id);
  }

  obterCategorias() {
    return [...new Set(this.produtos.map(p => p.categoria))];
  }

  buscar(termine) {
    this.filtros.busca = termine.toLowerCase();
    return this.aplicarFiltros();
  }

  aplicarFiltros() {
    let resultado = [...this.produtos];

    // Filtrar por busca
    if (this.filtros.busca) {
      resultado = resultado.filter(p =>
        p.nome.toLowerCase().includes(this.filtros.busca) ||
        p.descricao.toLowerCase().includes(this.filtros.busca) ||
        p.tags.some(t => t.toLowerCase().includes(this.filtros.busca))
      );
    }

    // Filtrar por categoria
    if (this.filtros.categoria) {
      resultado = resultado.filter(p => p.categoria === this.filtros.categoria);
    }

    // Filtrar por preço
    resultado = resultado.filter(p =>
      p.preco >= this.filtros.precoMin &&
      p.preco <= this.filtros.precoMax
    );

    // Aplicar ordenação
    resultado = this.ordenar(resultado);

    return resultado;
  }

  ordenar(produtos) {
    const copia = [...produtos];

    switch (this.filtros.ordenacao) {
      case 'preco-crescente':
        return copia.sort((a, b) => a.preco - b.preco);
      case 'preco-decrescente':
        return copia.sort((a, b) => b.preco - a.preco);
      case 'rating':
        return copia.sort((a, b) => b.rating - a.rating);
      case 'novidade':
        return copia.sort((a, b) => b.id - a.id);
      default: // relevancia
        return copia;
    }
  }

  definirFiltro(chave, valor) {
    this.filtros[chave] = valor;
    return this.aplicarFiltros();
  }

  redefinirFiltros() {
    this.filtros = {
      categoria: null,
      precoMin: 0,
      precoMax: 10000,
      busca: '',
      ordenacao: 'relevancia'
    };
    return this.aplicarFiltros();
  }

  obterDesconto(precoOriginal, precoAtual) {
    return Math.round(((precoOriginal - precoAtual) / precoOriginal) * 100);
  }
}

// Instância global
const gerenciadorProdutos = new GerenciadorProdutos();

// Função para renderizar grid de produtos
function renderizarProdutos(container, produtos, colunasGrid = 4) {
  if (!container) return;

  if (produtos.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 3rem 0;">
        <p class="text-muted mb-3">Nenhum produto encontrado</p>
        <a href="produtos.html" class="btn btn-primary">Ver todos os produtos</a>
      </div>
    `;
    return;
  }

  container.innerHTML = produtos.map(produto => {
    const desconto = gerenciadorProdutos.obterDesconto(produto.precoOriginal, produto.preco);

    return `
      <div class="card" style="cursor: pointer;" onclick="window.location.href='produto-detalhes.html?id=${produto.id}'">
        <div style="position: relative; overflow: hidden; height: 200px;">
          <img src="${produto.imagem}" alt="${produto.nome}" 
               style="width: 100%; height: 100%; object-fit: cover; transition: var(--transition);">
          ${desconto > 0 ? `
            <a href="javascript:void(0)" class="badge badge-danger" 
               style="position: absolute; top: 10px; right: 10px; z-index: 1;">
              -${desconto}%
            </a>
          ` : ''}
          ${produto.estoque <= 5 ? `
            <span class="badge badge-warning" 
                  style="position: absolute; top: 10px; left: 10px; z-index: 1;">
              Poucos itens
            </span>
          ` : ''}
        </div>
        <div class="card-body">
          <h5 style="height: 2.5rem; overflow: hidden; text-overflow: ellipsis;">${produto.nome}</h5>
          <div class="flex-center mb-2" style="justify-content: flex-start;">
            <span style="color: var(--accent-color); font-weight: 700;">★ ${produto.rating}</span>
            <span class="text-muted">(${produto.reviews})</span>
          </div>
          <p class="text-muted" style="font-size: 0.85rem; height: 2rem; overflow: hidden;">${produto.descricao}</p>
          <div class="flex-between mb-3">
            <div>
              ${produto.precoOriginal > produto.preco ? `
                <p class="text-muted" style="text-decoration: line-through; font-size: 0.85rem;">
                  ${formatCurrency(produto.precoOriginal)}
                </p>
              ` : ''}
              <p class="text-primary" style="font-size: 1.3rem; font-weight: 700;">
                ${formatCurrency(produto.preco)}
              </p>
            </div>
          </div>
          <button class="btn btn-primary w-100"  onclick="event.stopPropagation(); adicionarAoCarrinho(${produto.id}, '${produto.nome}', ${produto.preco}, '${produto.imagem}')">
            Adicionar ao Carrinho
          </button>
        </div>
      </div>
    `;
  }).join('');
}

// Função para inicializar filtros
function inicializarFiltros() {
  const selecionarCategoria = document.getElementById('filtro-categoria');
  const selecionarOrdenacao = document.getElementById('filtro-ordenacao');
  const inputBusca = document.getElementById('filtro-busca');
  const sliderPrecoMin = document.getElementById('filtro-preco-min');
  const sliderPrecoMax = document.getElementById('filtro-preco-max');

  if (selecionarCategoria) {
    selecionarCategoria.addEventListener('change', (e) => {
      gerenciadorProdutos.definirFiltro('categoria', e.target.value || null);
      atualizarProdutos();
    });
  }

  if (selecionarOrdenacao) {
    selecionarOrdenacao.addEventListener('change', (e) => {
      gerenciadorProdutos.definirFiltro('ordenacao', e.target.value);
      atualizarProdutos();
    });
  }

  if (inputBusca) {
    let timeout;
    inputBusca.addEventListener('input', (e) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        gerenciadorProdutos.buscar(e.target.value);
        atualizarProdutos();
      }, 300);
    });
  }

  if (sliderPrecoMin || sliderPrecoMax) {
    const atualizarPreco = () => {
      const min = parseInt(sliderPrecoMin?.value || 0);
      const max = parseInt(sliderPrecoMax?.value || 10000);

      if (document.getElementById('filtro-preco-min-label')) {
        document.getElementById('filtro-preco-min-label').textContent = formatCurrency(min);
      }
      if (document.getElementById('filtro-preco-max-label')) {
        document.getElementById('filtro-preco-max-label').textContent = formatCurrency(max);
      }

      gerenciadorProdutos.definirFiltro('precoMin', min);
      gerenciadorProdutos.definirFiltro('precoMax', max);
      atualizarProdutos();
    };

    sliderPrecoMin?.addEventListener('input', atualizarPreco);
    sliderPrecoMax?.addEventListener('input', atualizarPreco);
  }
}

function atualizarProdutos() {
  const container = document.querySelector('[data-produtos-grid]');
  const produtos = gerenciadorProdutos.aplicarFiltros();
  renderizarProdutos(container, produtos);
}

// Inicializar quando a página carregar
document.addEventListener('DOMContentLoaded', () => {
  inicializarFiltros();
  atualizarProdutos();
});
