# Reinhardt · laboratório de interface

Um blog estático em [Zola](https://www.getzola.org/) cuja página inicial é, por enquanto, uma bancada de widgets, cores, tipografia e estados. A referência visual original está em `reinhardt-tech.html`.

## Executar

Instale o [Zola](https://www.getzola.org/documentation/getting-started/installation/) (o projeto foi preparado para Zola 0.23) e, na raiz do repositório, execute:

```sh
zola serve
```

Acesse o endereço indicado pelo comando, normalmente <http://127.0.0.1:1111>. Para verificar e gerar o site:

```sh
zola check
zola build
```

O feed RSS é gerado em `public/rss.xml` e inclui artigos publicados com data. O resultado fica em `public/`, que não é versionado. O `base_url` em `config.toml` aponta para `https://reinhardt.dev.br`.

## Publicação no GitHub Pages

O workflow em `.github/workflows/deploy.yml` usa Zola 0.23.6, executa os testes de componentes, gera o site e publica `public/` no GitHub Pages. Ele roda a cada push na `main` e também pode ser iniciado manualmente pela aba **Actions**, em **Publicar no GitHub Pages** → **Run workflow**. Se o build ou os testes falharem, o deploy não acontece.

Para habilitar a publicação e o domínio:

1. Em **Settings → Pages → Build and deployment**, selecione **GitHub Actions** como fonte.
2. Em **Settings → Pages → Custom domain**, configure `reinhardt.dev.br`. O arquivo `static/CNAME` é mantido no projeto, mas o GitHub o ignora quando a publicação usa um workflow; ele não substitui essa configuração.
3. No provedor de DNS, configure o domínio raiz conforme a [documentação do GitHub Pages](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Para usar registros `A`, os quatro endereços são `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`. Para usar também `www.reinhardt.dev.br`, configure um `CNAME` de `www` para `pablo-lua.github.io`.
4. Depois da propagação do DNS e da emissão do certificado, habilite **Enforce HTTPS** na página de configurações do Pages.

O GitHub precisa receber os arquivos do projeto e do workflow na `main` para executar a primeira publicação. Confira o andamento e eventuais erros na aba **Actions**.

## Conteúdo e componentes

- `templates/index.html` contém a bancada. Adicione um widget à seção apropriada e inclua seus estados e comportamentos reais.
- `static/css/style.css` contém os estilos compartilhados. `static/js/site.js` é o ponto de entrada carregado em todas as páginas e importa os módulos por widget em `static/js/widgets/`; cada módulo inicializa os elementos presentes na página. Os arquivos `static/css/lab.css` e `static/js/lab.js` contêm apenas recursos específicos da vitrine, como a exibição dos valores da paleta. As durações compartilhadas ficam nos tokens `--motion-short` (300 ms) e `--motion-long` (500 ms), utilizados pelo CSS e pelo JavaScript.
- `templates/components.html` define componentes reutilizáveis, incluindo as molduras e as Demos de etapas. O visualizador de imagens é compartilhado pelo layout base.
- Crie artigos Markdown em `content/blog/`, com título, descrição e data no front matter. `templates/section.html` e `templates/page.html` cuidam da listagem e da leitura.
- Para uma moldura em conteúdo Markdown:

```md
{% <fieldset title="Nota de laboratório"> %}
Um bloco com **Markdown**.
{% </fieldset> %}
```

## Metadados e compartilhamento

O template compartilhado gera título, descrição, URL canônica, Open Graph, Twitter Card e JSON-LD diretamente no HTML. A página inicial e as seções usam o tipo `website`; páginas em `/blog/` usam `article`. O padrão vem de `config.toml`: o ícone `static/images/icon.png` é a imagem de compartilhamento, com 1200 × 1200 pixels. Por ser quadrada, ela pode ser recortada em cartões largos.

Para personalizar um artigo ou seção, acrescente os campos desejados ao front matter. Eles são opcionais; o título, a descrição e a imagem padrões continuam funcionando sem eles:

```toml
+++
title = "Título do artigo"
description = "Descrição para leitores e buscadores."
date = 2026-12-12

[extra]
og_title = "Título para compartilhar"
og_description = "Descrição para a prévia."
og_image = "images/og/minha-capa.png"
og_image_alt = "Descrição da imagem de capa."
og_image_width = 1200
og_image_height = 630
+++
```

Coloque imagens locais em `static/` e informe o caminho relativo a essa pasta, ou informe uma URL externa que comece com `https://`. Uma imagem personalizada deve estar disponível publicamente e ter seu próprio texto alternativo; informe largura e altura apenas quando conhecer suas dimensões reais. Com imagem própria, o texto e as dimensões da imagem padrão não são reutilizados automaticamente.

Outros campos opcionais em `[extra]` são `meta_title`, `meta_description`, `canonical_url` (HTTPS), `og_type` (`article` ou `website`), `og_site_name`, `og_locale`, `theme_color`, `twitter_card` (`summary` ou `summary_large_image`), `twitter_site`, `twitter_creator`, `article_section`, `author_name` e `author_url` (HTTPS). O título e a descrição normais continuam sendo a base para o conteúdo e o JSON-LD; `og_title` e `og_description` alteram apenas as prévias sociais. O campo `meta_description` altera a descrição de SEO e seu fallback social. Não configure perfis, URLs ou datas que não existam.

O `date` do artigo gera a data de publicação; `updated` gera a data de atualização quando informada. Nomes em `authors` do front matter substituem o autor padrão, e `author_name` permite um ajuste específico dos metadados. Tags de uma taxonomia `tags` configurada no Zola são incluídas como `article:tag`. Traduções existentes geram links alternativos. Valores vazios voltam aos padrões; uma imagem `http://` não é usada como capa.

Para testar os casos de personalização, traduções, caracteres especiais e JSON-LD, execute `python3 tests/test_metadata.py`. O teste também roda no workflow de deploy. Depois da publicação, confira uma URL real em aplicativos de compartilhamento: eles podem guardar prévias em cache e recortar a imagem de maneiras diferentes.

## Widgets criados dinamicamente

O módulo `static/js/site.js` exporta as mesmas funções usadas para inicializar os widgets presentes no HTML ao carregar a página. Depois de criar elementos por JavaScript e inseri-los no documento, você pode inicializar um elemento ou toda uma árvore:

```js
import { inicializarWidgets, inicializarProgresso } from './site.js';

const secao = document.createElement('section');
secao.innerHTML = `
  <div data-progress-widget>
    <progress data-progress-bar value="20" max="100"></progress>
    <output data-progress-output>20%</output>
    <button type="button" data-progress="10">Avançar</button>
  </div>
`;
document.body.append(secao);

// Inicialize todos os widgets da seção ou apenas o componente desejado.
inicializarWidgets(secao);
inicializarProgresso(secao.querySelector('[data-progress-widget]'));
```

Inicializações repetidas do mesmo elemento são seguras e não adicionam eventos duplicados. `inicializarWidgets` aceita o elemento em si, um contêiner, um `DocumentFragment` ou o documento inteiro; ele não observa alterações automaticamente. Portanto, chame-o novamente para cada árvore inserida depois do carregamento.

Também é possível importar funções individuais de `./site.js`: `inicializarCodigo`, `inicializarGaleriaCodigo`, `inicializarSelect`, `inicializarDetalhes`, `inicializarProgresso`, `inicializarDemo`, `inicializarImagem`, `inicializarVisualizadorImagem`, `inicializarAbas`, `inicializarDialogo`, `inicializarAberturaDialogo`, `inicializarAcionadorNotificacao` e `inicializarAlternadorTema`. `criarDica`, `lancarNotificacao`, `definirTema` e `criarAnimadorProgresso` também estão disponíveis para chamadas diretas. As funções de inicialização aplicam o comportamento aos elementos HTML fornecidos; não geram a estrutura do widget. Para componentes com filhos de outros tipos, use `inicializarWidgets` no contêiner para inicializar todos eles.

O realce de sintaxe do Zola é gerado durante o build. Blocos de código inseridos depois no navegador recebem barra, identificação, cópia e quebra de linha, mas não recebem realce automático do Giallo.

## Usar os widgets em outras páginas

Aplique as classes e atributos no conteúdo ou nos templates. Os scripts compartilhados são carregados pelo layout base e permitem várias instâncias na mesma página. Use um `id` diferente para cada Demo, diálogo ou template de dica.

- **Botões:** combine `button` com `primary`, `secondary`, `ghost` ou uma das variantes `intent-success`, `intent-info`, `intent-warning`, `intent-danger` e `intent-special`. Para uma dica de texto, use `data-tooltip="Descrição"`.
- **Notificações:** adicione `data-notify="Mensagem"` a um botão. Opcionalmente, use `data-notify-variant` com `success`, `info`, `warning`, `danger` ou `special`. Em um módulo JavaScript dentro de `static/js/`, importe `lancarNotificacao` de `./widgets/notifications.js` e chame `lancarNotificacao("Mensagem", { variante: "success" })`. A função também funciona em diálogos; se necessário, passe o elemento que iniciou a ação em `origem`.
- **Diálogos:** abra um `<dialog id="meu-dialogo">` com `data-open-dialog="meu-dialogo"` e feche-o com um botão `data-close-dialog` dentro do diálogo. Escape também fecha o diálogo.
- **Dicas:** use `data-tooltip="Texto"` para texto simples ou `data-tooltip-template="id-do-template"` para conteúdo de um `<template>`. Adicione `data-tooltip-interactive` e `data-tooltip-label="Nome"` para uma dica com botões aberta por clique. Para um botão desabilitado, coloque a dica em um contêiner focável. Para elementos criados dinamicamente, importe `criarDica` de `./widgets/tooltips.js` em um módulo dentro de `static/js/` e chame `criarDica(elemento, { conteudo: "Texto" })` após inserir o elemento na página. Para conteúdo com botões, passe um elemento HTML em `conteudo`, `interativa: true` e, opcionalmente, `rotulo`. A função retorna a instância do Tippy; uma segunda chamada para o mesmo elemento retorna a instância existente.
- **Imagens:** coloque uma miniatura `<img>` dentro de um botão `.image-trigger` com `data-image-full="URL-da-imagem-grande"`. O layout base oferece a visualização ampliada; um `<figcaption>` opcional é usado como legenda. Para ícones circulares, acrescente `image-icon` e um tamanho de `image-icon--xs` a `image-icon--xxl`; a classe também funciona diretamente em imagens sem botão. O tamanho `xxl` vai até 300 pixels e se ajusta ao espaço disponível.
- **Código:** blocos Markdown cercados por crases triplas recebem automaticamente realce, identificação da linguagem, quebra de linha e cópia. As cores de identificação ficam nas classes `language-*`.
- **Progresso:** agrupe um `<progress data-progress-bar>`, um `<output data-progress-output>` e botões com `data-progress="10"` ou `data-progress="-10"` em um elemento `data-progress-widget`.
- **Abas:** agrupe botões `.tabs-button` com `data-tab` e `aria-controls` e seus painéis `data-tab-panel` em um contêiner `data-tabs`. Cada `aria-controls` aponta para o `id` único do painel; use `aria-pressed="true"` na aba inicial e `hidden` nos demais painéis.
- **Listas e timeline:** use `.timeline-horizontal` dentro de `.timeline-scroll` para uma linha do tempo horizontal, `.timeline-list` para eventos verticais e `.structured-list` para listas ordenadas ou aninhadas.
- **Expandir/recolher:** coloque o conteúdo de um `<details>` em um elemento `.details-content` depois do `<summary>` para obter a animação.
- **Demo de etapas:** invoque o componente abaixo e coloque cada etapa em um elemento `data-demo-step`. Use `hidden` nas etapas posteriores à primeira. Cada etapa aceita código, `.demo-observation`, etiquetas e imagens; o contador e a barra são calculados automaticamente.

```html
{% <step_demo id="minha-demo" title="Uma experiência" eyebrow="DEMO / EXEMPLO" description="Use os controles ou as setas."> %}
<section class="demo-step" data-demo-step>
  <div class="demo-step-heading"><h4>Primeira etapa</h4><span class="badge teal">Novo</span></div>
  <p>Conteúdo da primeira etapa.</p>
  <div class="demo-observation"><strong>Observação</strong><p>Uma nota de apoio.</p></div>
</section>
<section class="demo-step" data-demo-step hidden>
  <h4>Segunda etapa</h4><p>Outro conteúdo.</p>
</section>
{% </step_demo> %}
```

O seletor no cabeçalho alterna entre temas claro e escuro e guarda a preferência no navegador. As cores da vitrine exibem valores hexadecimais e HSL do tema ativo. Cada trecho de código identifica a linguagem e oferece quebra de linha e cópia para a área de transferência do navegador. As cores de identificação são definidas pelas classes `language-*` no CSS.

A galeria usa imagens externas do Lorem Picsum e o estilo de dicas usa Tippy.js e Popper carregados por CDN. As ações da dica são exemplos locais.

Os formulários da bancada são apenas exemplos locais: não enviam nem armazenam dados.

## Fontes

OpenMono é carregada para trechos de código pelo jsDelivr, a partir de uma versão fixa do repositório oficial; há uma alternativa monoespaçada se ela não carregar. Os blocos Markdown são renderizados com o realce Giallo do Zola.

Nunito é carregada do Google Fonts. Para textos longos, `Timeless Sans` é carregada diretamente do site oficial, sem adicionar seus arquivos ao repositório; `Segoe UI` e sans-serif servem de alternativas. A [Timeless Free Font License](https://www.timeless.co/type/timeless-free-font-license-1.2.pdf) permite incorporação em sites. O endereço usado em `static/css/style.css` é um recurso da página oficial e pode precisar de atualização se o site da Timeless alterar seus arquivos.

### Vitrine de linguagens

A página de debug mantém seus trechos em `static/examples/vitrine.md`. A vitrine reutilizável usa `data-code-language-gallery`, um `select` com `data-code-language-select` e um contêiner `data-code-language-sources` com blocos de código: as opções são geradas a partir das linguagens de cada bloco. Para escolher a opção inicial, use `data-code-language-default` na galeria. Também é possível fornecer opções e painéis `data-code-language-example` manualmente, com valores correspondentes. Os nomes e aliases compartilhados ficam em `static/js/widgets/code.js`; as cores e os ícones ficam nas classes `.language-*` do CSS.

A entrada Blood usa uma gramática provisória sem regras apenas para preservar a identificação. Quando a sintaxe oficial for publicada, substitua `syntaxes/blood.json` por uma gramática apropriada e atualize o exemplo. Os ícones são carregados externamente; SQL, Batch e Blood usam símbolos representativos.

Os selects são aprimorados pelo Tom Select, carregado via CDN, com busca e cores do tema. O select HTML continua funcionando caso a biblioteca não carregue; adicione `data-native-select` para manter um select nativo. O comportamento também sincroniza o controle quando o formulário é limpo.

### Escrever código próprio em qualquer página

Escreva o trecho diretamente no arquivo Markdown do artigo, com a linguagem depois das crases de abertura. Não é necessário cadastrar uma linguagem nem modificar os exemplos da vitrine:

````md
```rust
fn dobro(valor: i32) -> i32 {
    valor * 2
}
```

```sql
SELECT titulo FROM artigos;
```
````

Você pode escrever quantos blocos quiser, inclusive vários da mesma linguagem e dentro de uma moldura. Cada um recebe seu próprio realce e seus próprios controles de cópia e quebra de linha. O arquivo [`content/blog/como-este-blog-foi-construido.md`](content/blog/como-este-blog-foi-construido.md) é um artigo que usa blocos e widgets reais. Os exemplos em `static/examples/vitrine.md` pertencem apenas à página de debug e não participam dos blocos escritos em outras páginas. As linguagens e os aliases reconhecidos para realce dependem do Giallo do Zola; Blood está identificada, mas aguarda uma gramática oficial.

Em HTML também é possível escrever `<pre><code class="language-rust">...código escapado...</code></pre>` para receber identificação e controles. Para realce automático, prefira os blocos Markdown, que são processados pelo Zola durante a geração.
