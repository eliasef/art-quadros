# Art Quadros - TODO

## Estrutura de Dados
- [x] Schema de produtos (quadros) com imagem, título, descrição, preço, categoria
- [x] Schema de pedidos (orders) com status e itens
- [x] Schema de itens de pedido (order_items)
- [x] Seed de produtos iniciais com imagens de exemplo

## Backend (tRPC)
- [x] Router de produtos (listar, detalhes, por categoria)
- [x] Router de carrinho (adicionar, remover, listar itens)
- [x] Router de checkout (criar pedido, processar pagamento)
- [x] Router de pedidos (listar pedidos do usuário)

## Frontend - Design System
- [x] Paleta de cores profissional para galeria de arte
- [x] Tipografia elegante (Google Fonts)
- [x] Componentes customizados (ProductCard, CartItem)
- [x] Layout responsivo mobile-first

## Frontend - Páginas
- [x] Página inicial (Home) com hero section e produtos em destaque
- [x] Página de catálogo de produtos com filtros por categoria
- [x] Página de detalhes do produto
- [x] Página de carrinho de compras
- [x] Página de checkout
- [x] Página de confirmação de pedido
- [ ] Página de meus pedidos (área do usuário)
- [x] Página de contato com Instagram e WhatsApp

## Funcionalidades do Carrinho
- [x] Adicionar produto ao carrinho
- [x] Remover produto do carrinho
- [x] Atualizar quantidade
- [x] Persistência do carrinho (localStorage)
- [x] Badge com quantidade de itens no header

## Sistema de Checkout
- [x] Formulário de dados de entrega
- [x] Resumo do pedido
- [x] Cálculo de total
- [x] Criação de pedido no banco
- [x] Página de confirmação

## UX/UI
- [x] Animações suaves (framer-motion)
- [x] Loading states em todas as operações
- [x] Toast notifications para feedback
- [x] Imagens otimizadas e lazy loading
- [x] Design responsivo testado em mobile/tablet/desktop

## Testes
- [x] Testes vitest para routers de produtos
- [x] Testes vitest para routers de carrinho
- [x] Testes vitest para routers de checkout

## Bugs
- [x] Corrigir erro de <a> aninhado no Header (Link dentro de <a>)
