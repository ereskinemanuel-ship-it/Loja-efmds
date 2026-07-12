## Plano de trabalho — Ajustes no site E.F.M.D.S

Resumo do pedido do utilizador:
1. Não consegue entrar no menu Admin através do login → corrigir login para admin (e garantir que funcione).
2. Menus não estão organizados → cada produto deve aparecer no menu correcto.
3. Analisar as imagens que ele enviou anteriormente (screenshots do site em produção) e replicar o layout/frases em todo o site.
4. Menus sem produtos: adicionar pelo menos 2 produtos de exemplo em cada.
5. Dizer o caminho exacto no PC onde se encontra o ficheiro .zip final.
6. Quando clicar em login, a página de fundo deve permanecer visível (login deve abrir num modal/por cima), não numa página em branco/tela separada.
7. Ao clicar num produto, levar directamente para os detalhes desse produto (já deveria, mas confirmar/corrigir).
8. A fatura/comprovativo/recibo deve ser algo mais sério e complexo (layout profissional, com logotipo, dados da loja, dados do cliente, itens, totais, QR/assinatura, etc.).

## Ordem de execução sugerida

### Fase 1 — Correções estruturais e de dados
1.1 Corrigir o login de admin (redireccionamento, validação, reset se necessário).  
1.2 Organizar produtos por categoria correcta no `data.js` / base de dados localStorage.  
1.3 Garantir que cada menu principal (Consolas, PC, Câmera, Telefone, Placa de Vídeo, Placa Mãe, Jogos (Discos), Memória RAM) tenha pelo menos 2 produtos de exemplo.  
1.4 Garantir que clicar num produto em qualquer lista leva para `product.html?id=...` com os detalhes correctos.

### Fase 2 — Melhorias de UI/UX
2.1 Transformar o login num modal que aparece por cima da página actual, sem redireccionar para `login.html`.  
2.2 Analisar as 6 screenshots enviadas pelo utilizador e aplicar exactamente o mesmo layout, frases e componentes em todas as páginas/categorias/produtos (consistência total).  
2.3 Melhorar o recibo/comprovativo/fatura: layout profissional A4 com cabeçalho (logo, nome, morada, NIF/telefone/email), dados do cliente, tabela de itens, subtotal, IVA, total, observações, termos, QR code/assinatura, número de recibo, data, e opção de descarregar PDF.

### Fase 3 — Testes e empacotamento
3.1 Testar: login admin funciona, categorias têm produtos, clique em produto leva a detalhes, login aparece em modal, fatura PDF gera correctamente.  
3.2 Actualizar as pastas `/original`, `/teste` e regenerar `loja-ao-final.zip`.  
3.3 Informar o caminho exacto do .zip e abrir o site para teste.

## Decisões a confirmar
- Login modal: vou implementar um modal que aparece em cima de qualquer página quando se clica em "Entrar". Se quiseres manter a página `login.html` como fallback para partilha directa, posso mantê-la.
- Fatura/Recibo: vou criar um layout profissional A4. Se quiseres campos específicos (ex: NIF, IBAN, número de ordem, etc.), diz.
- Os produtos de exemplo que vou adicionar nas categorias vazias serão genéricos mas realistas (podes depois editar/remover no admin).
