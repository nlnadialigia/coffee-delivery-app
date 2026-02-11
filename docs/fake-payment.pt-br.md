# Guia de Pagamento Simulado (Fake Payment) 💳

Este documento explica como utilizar e testar o sistema de pagamento simulado no Coffee Delivery. Como este é um ambiente de demonstração, não são realizadas transações reais.

## 1. Cartão de Crédito/Débito (Stripe Test Mode) 💳

Para simular pagamentos com cartão, utilizamos o padrão do **Stripe Test Mode**. Você pode utilizar os seguintes números de cartão de teste:

| Bandeira | Número do Cartão | Validade | CVC |
| :--- | :--- | :--- | :--- |
| **Visa** | `4242 4242 4242 4242` | Qualquer futuro | `123` |
| **Mastercard** | `5555 5555 5555 4444` | Qualquer futuro | `123` |
| **Visa (Erro de Saldo)** | `4000 0000 0000 0002` | Qualquer futuro | `123` |

### Como funciona no App:
1. No **Checkout**, selecione "Cartão de Crédito" ou "Cartão de Débito".
2. Atualmente, o sistema apenas registra a escolha. Em uma integração futura com o Stripe Elements, você veria o campo para digitar esses números.

## 2. PIX (Mock Simulation) 📱

A simulação de PIX é feita através de um QR Code real e escaneável que redireciona para uma página explicativa.

### Dados para Teste:
- **Chave PIX**: `coffee-delivery-fake-key-123`
- **QR Code**: Exibido na tela de pagamento PIX (`/checkout/pix`).

### Fluxo de Teste:
1. Selecione "PIX" no checkout.
2. Você será redirecionado para a página `/checkout/pix` com:
   - **QR Code escaneável**: Aponte a câmera do celular para ser redirecionado a uma página explicativa (`/pix-info`) informando que é um projeto de estudo.
   - **Chave PIX copiável**: Clique no botão de copiar para simular o pagamento via chave.
3. Clique em "Confirmar Pagamento (Simulado)" para finalizar.
4. O sistema processará o pedido como pendente até que seja marcado como "Pago" no **Painel Administrativo**.

## 3. Gestão no Dashboard (Admin) 🛠️

Você pode controlar o fluxo de pagamento manualmente:
1. Vá para `/[locale]/admin/orders`.
2. Localize o pedido desejado.
3. Clique no ícone de **Relógio** para marcar como **Paid** (Pago).
4. Clique no ícone de **Caminhão** para marcar como **Delivered** (Entregue).

## 4. Integração Técnica (O que há por trás?)

Atualmente, o checkout utiliza **Server Actions** para salvar o pedido diretamente no banco de dados PostgreSQL com o status `pending`. Não há processamento de gateway real, apenas o registro da **Payment Method** escolhida pelo usuário.

---

*Nota: Nunca utilize dados de cartões reais neste projeto.*
