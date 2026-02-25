# 🚀 Eletro Store - Marketplace de Eletrônicos

Um marketplace completo e moderno de eletrônicos desenvolvido com HTML5, CSS3 e JavaScript puro.

## 📋 Visão Geral

Eletro Store é um marketplace fictício full-stack de eletrônicos que demonstra:
- ✅ Design responsivo e moderno
- ✅ Interface fluida e intuitiva
- ✅ Funcionalidades completas de e-commerce
- ✅ Sistema de carrinho com localStorage
- ✅ Validação de formulários
- ✅ Catálogo de produtos dinâmico
- ✅ Sem dependências externas (vanilla JavaScript)

## 📁 Estrutura do Projeto

```
Eletro Store/
├── index.html                 # Home page
├── produtos.html              # Catálogo de produtos
├── produto-detalhes.html      # Detalhes do produto
├── carrinho.html              # Carrinho de compras
├── checkout.html              # Finalização de compra
├── sobre.html                 # Sobre a empresa
├── contato.html               # Página de contato
├── minha-conta.html           # Conta do usuário
│
├── css/
│   ├── style.css              # Estilos principais e utilities
│   ├── navbar.css             # Estilo da barra de navegação
│   └── footer.css             # Estilo do rodapé
│
├── js/
│   ├── script.js              # JavaScript geral (navbar, form validation)
│   ├── carrinho.js            # Gerência do carrinho de compras
│   └── produtos.js            # Gerência de produtos e filtros
│
└── images/                    # Pasta para imagens
```

## 🎨 Características de Design

### Paleta de Cores
- **Primária**: #FF6B35 (Laranja)
- **Secundária**: #004E89 (Azul Escuro)
- **Acentuada**: #F7B801 (Amarelo)
- **Dark**: #1a1a1a
- **Light**: #f8f9fa

### Recursos CSS
- Grid Fluido Responsivo
- Flexbox Moderno
- Variáveis CSS para fácil customização
- Animações Suaves
- Mobile-First Responsiveness
- Efeitos de Hover Elegantes

### Componentes Reutilizáveis
- Botões (Primário, Secundário, Outline, Danger)
- Cards Flutuantes
- Formulários Validados
- Alertas e Notificações
- Badges e Badges de Desconto
- Grid Responsivo (2, 3, 4 colunas)

## 🚀 Como Usar

### 1. Abrir o Projeto
Simplesmente abra o arquivo `index.html` em seu navegador:

```bash
# Opção 1: Clique duplo em index.html
# Opção 2: Use um servidor local
python -m http.server 8000
# Acesse: http://localhost:8000
```

### 2. Navegação

**Pages Principais:**
- **Home** - Página inicial com seções de destaques
- **Produtos** - Catálogo com filtros avançados
- **Detalhes** - Informações completas do produto
- **Carrinho** - Resumo dos itens selecionados
- **Checkout** - Finalização de compra com formulário
- **Sobre** - História e informações da empresa
- **Contato** - Formulário e FAQ
- **Minha Conta** - Perfil, pedidos, endereços

## ⚙️ Funcionalidades

### Carrinho de Compras
```javascript
// Adicionar ao carrinho
adicionarAoCarrinho(id, nome, preco, imagem, quantidade);

// O carrinho usa localStorage para persistência
// Dados salvos automaticamente no navegador
```

### Sistema de Produtos
- 12 produtos fictícios pré-carregados
- Filtros por categoria, preço e busca
- Ordenação por relevância, preço e rating
- Sistema de desconto automático

### Validação de Formulários
```javascript
// Validates suportadas:
- required (obrigatório)
- email (formato de email)
- phone (telefone)
- cpf (CPF válido)
- password (senha forte)
```

### Armazenamento Local
```javascript
// Dados persistidos automaticamente:
- Carrinho de compras
- Histórico de navegação
- Preferências do usuário
```

## 🛠️ Customização

### Alterar Cores
Edite as variáveis CSS em `css/style.css`:

```css
:root {
  --primary-color: #FF6B35;
  --secondary-color: #004E89;
  --accent-color: #F7B801;
  /* ... */
}
```

### Adicionar Novos Produtos
Edite o array `produtosDatabase` em `js/produtos.js`:

```javascript
{
  id: 13,
  nome: 'Novo Produto',
  categoria: 'eletrônicos',
  preco: 999.99,
  precoOriginal: 1299.99,
  rating: 4.5,
  reviews: 100,
  imagem: 'URL_DA_IMAGEM',
  descricao: 'Descrição do produto',
  estoque: 50,
  especificacoes: {
    // especificações técnicas
  },
  tags: ['tag1', 'tag2']
}
```

### Personalizar Textos
- Logo e nome: Altere "Eletro Store" e "⚡" em todas as páginas
- Descrições: Edite textos diretamente no HTML
- Emails/Telefones: `contato.html`

## 📱 Responsividade

O projeto é 100% responsivo:
- **Desktop**: 1200px+ (4 colunas de produtos)
- **Tablet**: 768px-1199px (2-3 colunas)
- **Mobile**: <768px (1 coluna, menu hamburger)

## 🔧 JavaScript Modular

### script.js - Funcionalidades Globais
- Navbar mobile toggle
- Validação de formulários
- Armazenamento local
- Notificações Toast

### carrinho.js - E-commerce
- Gerência de itens
- Cálculo de totais, fretes e impostos
- Persistência no localStorage

### produtos.js - Catálogo
- Gerência de produtos
- Sistema de filtros avançados
- Renderização dinâmica de grid

## 🎯 Casos de Uso

✅ **Protótipo de E-commerce**
✅ **Template para Marketplace**
✅ **Projeto de Aprendizado**
✅ **Base para Customizações**
✅ **Portfolio Profissional**
✅ **Demonstração de Skills Web**

## 🚀 Próximas Melhorias Sugeridas

- [ ] Integração com API real
- [ ] Sistema de usuários com autenticação
- [ ] Wishlist/Favoritos persistente
- [ ] Reviews e comentários de clientes
- [ ] Busca full-text avançada
- [ ] Recomendações por IA
- [ ] Dark mode
- [ ] Notificações push
- [ ] Integrações de pagamento (Stripe, PayPal)
- [ ] Analytics e tracking

## 📄 Licença

Projeto fictício para fins educacionais e demonstrativos.

## 👨‍💻 Desenvolvido com

- **HTML5** - Estrutura semântica
- **CSS3** - Design moderno e responsivo
- **JavaScript (ES6)** - Interatividade sem dependências
- **LocalStorage** - Persistência de dados

---

**Desenvolvido em 2026** | **Eletro Store Marketplace**
