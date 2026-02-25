# 🎨 GUIA DE DESIGN - ELETRO STORE

## Paleta de Cores

### Cores Principais
```
Primária (Laranja):      #FF6B35  RGB(255, 107, 53)
Secundária (Azul):       #004E89  RGB(0, 78, 137)
Acentuada (Amarelo):     #F7B801  RGB(247, 184, 1)
Dark Background:         #1a1a1a  RGB(26, 26, 26)
Light Background:        #f8f9fa  RGB(248, 249, 250)
```

### Cores de Sinalização
```
Sucesso (Verde):         #27ae60  RGB(39, 174, 96)
Perigo (Vermelho):       #e74c3c  RGB(231, 76, 60)
Aviso (Orange):          #ffc107  RGB(255, 193, 7)
Info (Azul claro):       #d1ecf1  RGB(209, 236, 241)
```

### Textos
```
Texto Escuro:            #2c3e50  RGB(44, 62, 80)
Texto Claro:             #7f8c8d  RGB(127, 140, 141)
Border Color:            #e0e0e0  RGB(224, 224, 224)
```

## Tipografia

### Fonte Principal
**Font Family**: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif

### Tamanhos
```
h1:  2.5rem   (40px)
h2:  2rem     (32px)
h3:  1.5rem   (24px)
h4:  1.25rem  (20px)
p:   1rem     (16px)
```

### Pesos
```
Regular:   400
Medium:    500
Semibold:  600
Bold:      700
Extra Bold: 800
```

## Componentes Principais

### 1. Botões
```html
<!-- Primário -->
<button class="btn btn-primary">Botão Primário</button>

<!-- Secundário -->
<button class="btn btn-secondary">Botão Secundário</button>

<!-- Acentuado -->
<button class="btn btn-accent">Botão Acentuado</button>

<!-- Outline -->
<button class="btn btn-outline">Botão Outline</button>

<!-- Tamanhos -->
<button class="btn btn-sm">Pequeno</button>
<button class="btn btn-lg">Grande</button>
```

### 2. Cards
```html
<div class="card">
  <div class="card-header">Cabeçalho</div>
  <div class="card-body">Conteúdo</div>
  <div class="card-footer">Rodapé</div>
</div>
```

### 3. Grid
```html
<!-- 4 colunas responsivas -->
<div class="grid grid-4">
  <div class="card">...</div>
  <div class="card">...</div>
  <!-- ... -->
</div>

<!-- 3 colunas responsivas -->
<div class="grid grid-3">...</div>

<!-- 2 colunas responsivas -->
<div class="grid grid-2">...</div>
```

### 4. Alertas
```html
<div class="alert alert-success">Sucesso!</div>
<div class="alert alert-danger">Erro!</div>
<div class="alert alert-warning">Aviso!</div>
<div class="alert alert-info">Informação!</div>
```

### 5. Badges
```html
<span class="badge badge-primary">Primary</span>
<span class="badge badge-secondary">Secondary</span>
<span class="badge badge-success">Success</span>
<span class="badge badge-danger">Danger</span>
```

## Espaçamento

### Margins
```
mt-1 = margin-top: 0.5rem
mt-2 = margin-top: 1rem
mt-3 = margin-top: 1.5rem
mt-4 = margin-top: 2rem
mt-5 = margin-top: 3rem

(também: mb, mx, my, etc.)
```

### Padding
```
px-2 = padding: 0 1rem
px-3 = padding: 0 1.5rem
px-4 = padding: 0 2rem

py-2 = padding: 1rem 0
py-3 = padding: 1.5rem 0
py-4 = padding: 2rem 0
py-5 = padding: 3rem 0
```

## Efeitos e Animações

### Sombras
```css
--shadow-sm = 0 2px 8px rgba(0, 0, 0, 0.1)
--shadow-md = 0 4px 16px rgba(0, 0, 0, 0.15)
--shadow-lg = 0 8px 24px rgba(0, 0, 0, 0.2)
```

### Transições
```css
--transition = all 0.3s cubic-bezier(0.4, 0, 0.2, 1)
```

### Animações
```
fadeIn - Fade com deslocamento vertical
slideInLeft - Desliza da esquerda
pulse - Pisca suave
```

## Layout Responsivo

### Breakpoints
```
Mobile:  < 480px
Tablet:  480px - 768px
Desktop: 768px - 1200px
Large:   > 1200px
```

### Grid Responsivo
```
Grid 4 colunas: 4 no desktop → 1 no mobile
Grid 3 colunas: 3 no desktop → 1 no mobile
Grid 2 colunas: 2 no desktop → 1 no mobile
```

## Estrutura de Página

### Header (Navbar)
```
Altura: 80px
Fundo: Gradiente azul
Sticky: Sim
Z-index: 1000
```

### Hero Section
```
Altura: Variável (2-5rem de padding)
Fundo: Gradiente cores principais
Texto: Branco/Light
Mobile: Ajusta tamanhos de fonte
```

### Container
```
Max Width: 1200px
Padding: 20px (desktop) / 15px (tablet) / 0 (mobile)
Margin: 0 auto
```

### Footer
```
Altura: Variável
Fundo: Dark com gradiente
Múltiplas seções em grid responsivo
```

## Acessibilidade

### Contraste
- Texto escuro em fundo claro ✅
- Texto claro em fundo escuro ✅
- Relação de contraste: 4.5:1 mínimo

### Focagem
```css
input:focus {
  outline: none;
  border-color: var(--primary-color);
  box-shadow: 0 0 0 3px rgba(255, 107, 53, 0.1);
}
```

### Semântica
- Uso correto de heading (h1, h2, h3...)
- Alt em imagens (quando houver backend)
- Labels em formulários
- Buttons semânticos

## Padrões de Interação

### Hover States
- Botões: Cor mais escura + elevação (translateY)
- Cards: Elevação + sombra aumentada
- Links: Cor secundária + underline animado

### Estados Ativos
- Navbar: Barra amarela (acentuada) em baixo
- Tabs: Barra colorida + background claro
- Checkboxes: Cor primária

### Loading States
- Opacity reduzida
- Cursor disabled
- Spinner animado

## Variáveis CSS

```css
:root {
  --primary-color: #FF6B35;
  --secondary-color: #004E89;
  --accent-color: #F7B801;
  --dark-bg: #1a1a1a;
  --light-bg: #f8f9fa;
  --text-dark: #2c3e50;
  --text-light: #7f8c8d;
  --border-color: #e0e0e0;
  --success-color: #27ae60;
  --danger-color: #e74c3c;
  --shadow-sm: 0 2px 8px rgba(0, 0, 0, 0.1);
  --shadow-md: 0 4px 16px rgba(0, 0, 0, 0.15);
  --shadow-lg: 0 8px 24px rgba(0, 0, 0, 0.2);
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
```

---

**Eletro Store Design System** | 2026
