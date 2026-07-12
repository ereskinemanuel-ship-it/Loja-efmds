# Plano de Testes — E.F.M.D.S / Loja AO

## Credenciais de admin
- Email: `geral@efmds.com`
- Senha: `02051999Ere*`
- Chave mestra de recuperação: `FMDS-MESTRE-2026`

## Como abrir o site
1. Vai a `C:\Users\Ereskine Manuel\.verdent\workspace\loja-ao-unzipped`
2. Abre `index.html` no Chrome/Edge (recomendo Edge, foi o navegador usado nos testes do worker).
   Ou, para testar como servidor local, abre o terminal nessa pasta e corre:
   `py -m http.server 8080`
   Depois abre `http://localhost:8080`.

---

## Checklist de testes

### 1. Página Inicial
- [ ] Header está igual: top bar (LUANDA · ANGOLA · Kz, Entregas em Angola, efmds.com), logo, barra de pesquisa, Entrar, carrinho, menu completo.
- [ ] Secção "Destaques" aparece.
- [ ] Secção "Novidades" aparece.
- [ ] Secção "Curiosidades" aparece.
- [ ] Clicar num produto de destaque/novedade leva para `product.html`.
- [ ] Footer igual em todas as páginas: logo, descrição, contactos, Categorias, Apoio ao Cliente, copyright.

### 2. Navegação / Menus
- [ ] Todos os menus existem na ordem: Início, Consolas, PC, Câmera, Telefone, Placa de Vídeo, Placa Mãe, Jogos (Discos), Memória RAM, Serviços, Encomenda, Sobre Nós.
- [ ] Consolas → mostra produtos PS3/PS4/PS5/Xbox SEM submenus.
- [ ] PC → mostra "SEM PRODUTOS" e botão "Encomendar".
- [ ] Clicar num menu muda o destaque/sublinhado activo.

### 3. Página de Produto
- [ ] Breadcrumb Início > categoria > nome do produto.
- [ ] Botão "Voltar" funciona.
- [ ] Badge da categoria (ex: consolas).
- [ ] Título do produto.
- [ ] Avaliação em estrelas + contagem.
- [ ] Bloco de preço com selo (Vendido/Indisponível/Encomendar).
- [ ] Texto "Preço inclui IVA. Entrega mediante consulta.".
- [ ] Descrição curta.
- [ ] Especificações: Nome do Modelo, Condição, Cor Principal, Armazenamento, Número de Comandos, Marca, etc.
- [ ] Selector de quantidade e "STOCK: N".
- [ ] Referência do produto visível.
- [ ] Carrossel de imagem principal com legenda.
- [ ] 3 selos: Entrega Rápida, Garantia 2 Anos, Devolução Fácil.
- [ ] Abas: Especificações | O que vem na Caixa | Descrição — com conteúdo.

### 4. Pesquisa
- [ ] Pesquisar "RTX" ou "PS5" devolve resultados na `category.html`.
- [ ] Pesquisar termo inexistente mostra estado vazio.

### 5. Carrinho
- [ ] Adicionar produto ao carrinho.
- [ ] Ver carrinho com produto, quantidade e total em KZ.
- [ ] Alterar quantidade.
- [ ] Remover produto.
- [ ] Total calculado correctamente.

### 6. Checkout
- [ ] Ir do carrinho para checkout.
- [ ] Ver resumo rico da encomenda.
- [ ] Botão para gerar recibo em PDF.
- [ ] PDF gerado contém dados da encomenda.

### 7. Serviços
- [ ] Página lista os 6 serviços exactos com preços exactos:
  - Manutenção de Consolas — 15.000 Kz
  - Montagem de PC — 25.000 Kz
  - Formatação e Instalação de Sistema — 8.000 Kz
  - Troca de Tela de Telefone — Sob consulta
  - Recuperação de Dados — 20.000 Kz
  - Instalação de Jogos — 5.000 Kz
- [ ] Cada um tem botão "Solicitar" funcional.

### 8. Encomenda
- [ ] Página tem separadores "Encomenda" (disponível) e "Venda por Encomenda" (indisponível).
- [ ] No separador "Encomenda", ao inserir referência, campos preenchem automaticamente.
- [ ] Campo "Forma de contacto" com opções: Chamada, WhatsApp, Email.
- [ ] Campo quantidade removido.
- [ ] Botão final diz "Encomendar".
- [ ] No separador "Venda por Encomenda", o cliente é informado do pagamento de 50% de sinal.
- [ ] Cliente só consegue fazer uma encomenda de cada vez (tentar segunda encomenda enquanto há pendente deve ser bloqueada).
- [ ] Encomenda pode ser enviada por WhatsApp ou Email.

### 9. Login / Admin
- [ ] Login de cliente funciona (podes criar conta ou usar conta de teste se houver).
- [ ] Login de admin com credenciais acima.
- [ ] Admin protege páginas internas (sem sessão redirecciona para login).
- [ ] Dashboard admin carrega.
- [ ] Consegue listar/adicionar/editar produtos.
- [ ] Consegue editar secção "Curiosidades" da homepage.
- [ ] Consegue configurar notificações por email.
- [ ] `reset-admin.html` permite repor credenciais.

### 10. Consistência visual
- [ ] Header e footer são idênticos em todas as páginas.
- [ ] Cores (escuro + dourado), tipografia e botões são consistentes.
- [ ] Nenhuma página mostra layout quebrado ou campos em falta.

---

## Resultados

| # | Teste | Status | Observações |
|---|-------|--------|-------------|
| 1 | Página Inicial | ⬜ Não testado | |
| 2 | Menus / Categorias | ⬜ Não testado | |
| 3 | Produto | ⬜ Não testado | |
| 4 | Pesquisa | ⬜ Não testado | |
| 5 | Carrinho | ⬜ Não testado | |
| 6 | Checkout / PDF | ⬜ Não testado | |
| 7 | Serviços | ⬜ Não testado | |
| 8 | Encomenda | ⬜ Não testado | |
| 9 | Login / Admin | ⬜ Não testado | |
| 10 | Consistência visual | ⬜ Não testado | |

Podes preencher este checkilst manualmente e depois reporta-me os resultados.
