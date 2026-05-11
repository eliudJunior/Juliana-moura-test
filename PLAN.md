# Plano do Site: Salão Juliana Moura

## 1. Visão Geral
Criação de um site completo, sofisticado e editorial para o Salão Juliana Moura. O salão oferece serviços completos de cabelo, manicure e pedicure. O site transmitirá luxo, profissionalismo e alta qualidade através de um design impecável.

## 2. Arquitetura e Tech Stack
- **Framework**: React (construído com Vite) + TypeScript.
- **Roteamento**: React Router DOM (abordagem Multi-page).
- **Estilização**: Vanilla CSS. Utilização avançada de variáveis CSS para um Design System robusto, garantindo consistência e flexibilidade.
- **Recursos Visuais**: 
  - Fotos de alta resolução via Unsplash (focadas em moda, beleza, cabelo e unhas).
  - Elementos procedurais elegantes (gradientes suaves, sobreposições, formas geométricas mínimas em CSS/SVG) para criar profundidade e texturas ricas.
- **Ícones**: Lucide React.

## 3. Estrutura de Páginas (Editorial Premium)
1. **Home (`/`)**: 
   - Hero section de grande impacto (Tipografia enorme + Imagem de destaque).
   - Introdução à filosofia do salão.
   - Prévia dos serviços principais com links rápidos.
   - Call-to-action (CTA) forte para agendamento.
2. **Cabelo (`/cabelo`)**: 
   - Detalhamento de procedimentos: Escova, Corte, Coloração, Mechas, Tratamentos de Reconstrução.
   - Layout estilo revista, alternando blocos de texto refinado com imagens.
3. **Unhas (`/unhas`)**: 
   - Foco em Manicure e Pedicure (Tradicional, Alongamento em Gel, Spa dos Pés).
   - Tabela de serviços elegante e galeria de resultados.
4. **Sobre (`/sobre`)**: 
   - A história da cabeleireira Juliana Moura.
   - O ambiente do salão e o compromisso com a excelência.
5. **Contato (`/contato`)**: 
   - Integração com WhatsApp para agendamentos.
   - Informações de endereço, horários de funcionamento e formulário de contato.

## 4. Design System & Estética
- **Paleta de Cores**:
  - *Base*: Off-white/Cream (`#FAF9F6`) para fundos, garantindo leveza.
  - *Texto/Contraste*: Charcoal profundo (`#1C1C1C`) em vez de preto puro, para elegância.
  - *Acentos*: Tons sofisticados como Terracota suave, Dourado Envelhecido ou um Verde Oliva profundo, trazendo calor e exclusividade.
- **Tipografia**:
  - *Títulos (Display)*: Uma fonte Serifada de alto contraste (ex: *Playfair Display* ou *Cinzel*).
  - *Corpo*: Uma fonte Sans-serif limpa e geométrica (ex: *Montserrat* ou *Inter* em pesos leves).
- **Direção de Arte**: Linhas finas, blocos de cor assimétricos, fotos com proporções verticais (retratos), animações de fade-in e scroll suaves (utilizando apenas CSS).

## 5. Plano de Execução
1. **Setup**: Criar o projeto Vite e estruturar pastas e rotas.
2. **Fundação Visual**: Implementar as variáveis CSS, fontes e estilos globais (Design System).
3. **Componentização**: Criar elementos reutilizáveis (Header, Footer, Botões, Cards Editoriais).
4. **Construção de Páginas**: Implementar cada página detalhadamente, focando no conteúdo e na estética.
5. **Polimento**: Ajustar responsividade (mobile-first), animações e contraste.