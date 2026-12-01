# design/

Mockups em HTML estático do Arara (Deliverus para varejo de moda). **Nenhuma tela vira componente antes do HTML dela estar `aprovado`.**

- Abra `index.html` com duplo clique (ou sirva a pasta: `npx http-server design -p 5598`).
- O estado de cada tela mora no próprio arquivo: `<meta name="mockup" data-estado="…">`.
  Os valores possíveis são `rascunho → revisao → aprovado → construido`. Só a pessoa troca para `aprovado`. Mudou o estado, atualize o selo no `index.html`.
- Cada mockup tem uma seção **“Assumido enquanto não houver resposta”**. Apague um item só quando ele for resolvido.
- Telas que o Deliverus já tem e que não mudam **não são redesenhadas**: o índice e a lateral apontam para `../../iJota/design/…`.
  Esses links supõem as duas pastas lado a lado em `D:\www`.

## Estrutura

```
assets/tokens.css    tokens + primitivos. Cópia do Deliverus (iJota/design/assets/tokens.css) com a marca trocada
                     (--primary, --marca-*), os status do pedido online e .amostra (cor do produto)
assets/painel.css    shell, tabela, gaveta (cópia do Deliverus; plataformas trocadas pelos canais de moda)
assets/pdv.css       terminal do PDV (cópia do Deliverus)
assets/moda.css      peças de moda usadas em 2+ telas: .foto 3:4, .grade (tamanho × cor), .tam, .cor-bt, .variante, .mk-assumido
assets/loja.css      loja online (apps/loja): topo, cartão de produto, botões da loja
assets/vitrine.css   tema Editorial da loja (vitrine de grife). Não carrega tokens.css: as variáveis --lj-* são o tema da lojista
assets/vitrine.js    peças em SVG enquanto não há foto (data-foto="url" troca pela foto), trilhos e interações do tema Editorial.
                     ?embed esconde as notas (usado na prévia do celular), ?estatico mostra tudo sem animação (captura de tela)
assets/shell.js      lateral + barra escura por área (vendas | estoque | financeiro), com links herdados
assets/pdv-shell.js  barra do PDV: Venda, Troca, Condicional, Separar online, Caixa
assets/icones.js     traço do lucide (cópia do Deliverus + shirt, ruler, hanger, briefcase, warehouse, undo-2…)
assets/mockup.js     barra de apresentação (não vai para o app)
pages/ modals/ patterns/
```

## Regras fixas (as mesmas do Deliverus)

- **Cor só por tom**: `data-tom="ok|alerta|erro|info|neutro|roxo|moeda|loja"` e `data-status="aguardando|pago|separando|pronto|enviado|entregue|cancelado"`.
- **Cor do produto não é tom.** Areia, Preto e Oliva vêm em `--amostra` (cadastro) e só aparecem em `.amostra`, `.foto` e `.cor-bt`.
- **Variante se escreve “Cor · Tamanho”**, nessa ordem, em todo lugar.
- **Grade: linhas = cores, colunas = tamanhos.** Célula tracejada (`.fora`) = combinação que não existe, diferente de zerada.
- **Número que se compara**: `.num`, mono, tabular, à direita. Preço de vitrine (loja): `.lj-preco`, tabular sem mono.
- **Botão desabilitado diz o motivo** (`title` ou texto ao lado). **Restrito esmaece, não some.**
- **Esgotado esmaece e risca, não some** (PDV e loja), para permitir avise-me e encomenda.
- Mudou token aqui, muda no app na mesma passada. Mudou token no Deliverus, decida se acompanha.

## Cuidado

Comentário CSS não pode conter `*/` por acidente (ex.: `apps/*/src`). Isso fecha o comentário e o
navegador descarta a regra seguinte inteira.
