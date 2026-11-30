# design/

Mockups em HTML estático. **Nenhuma tela vira componente antes do HTML dela estar `aprovado`.**

- Abra `index.html` (ou sirva a pasta: `npx http-server design -p 5599`).
- O estado de cada tela mora no próprio arquivo: `<meta name="mockup" data-estado="…">`.
  Os valores possíveis são `rascunho → revisao → aprovado → construido`. Só a pessoa troca para `aprovado`.
- Cada mockup tem uma seção **“Assumido enquanto não houver resposta”**. Apague um item só quando ele for resolvido.

## Estrutura

```
assets/tokens.css    tokens + primitivos (ESPELHO de packages/ui/base.css e do globals.css de apps/web)
assets/cardapio.css  peças do cardápio usadas em 2+ telas
assets/painel.css    shell e peças do painel usadas em 2+ telas (ESPELHO de packages/ui/painel.css)
assets/icones.js     traço do lucide (mesmo pacote do app)
assets/mockup.js     barra de apresentação (não vai para o app)
pages/  modals/      as telas
```

## Regras fixas

- **Cor só por tom**: `data-tom="ok|alerta|erro|info|neutro|moeda|loja"` e `data-status="<order_status>"`. Nenhum componente escreve cor literal.
- **Cardápio usa `--loja`** (vem de `stores.primary_color`); o painel usa `--primary` (marca Deliverus).
- **Número que se compara** (painel): `.num`, mono, tabular, à direita. Preço de vitrine (cardápio): `.preco`, tabular sem mono.
- **Botão desabilitado diz o motivo** (`title` ou texto ao lado).
- **Restrito esmaece, não some** (`.somente-leitura`).
- Mudou token aqui → muda no app na mesma passada.

## Cuidado

Comentário CSS não pode conter `*/` por acidente (ex.: `apps/*/src`). Isso fecha o comentário e o
navegador descarta a regra seguinte inteira. Já derrubou o `:root` uma vez.
