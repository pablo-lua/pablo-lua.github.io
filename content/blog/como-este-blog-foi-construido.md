+++
title = "Como este blog foi construído"
description = "Uma bancada de widgets, algumas decisões sobre Zola e os detalhes que apareceram pelo caminho."
date = 2026-12-12
+++

Por onde começar um blog? Pelos artigos, imagino. Só que, antes de escrever o primeiro, me peguei pensando em outra coisa: como eu queria que eles fossem apresentados? Não apenas a cor do fundo ou o tamanho do título, mas também o que aconteceria quando eu quisesse mostrar código, ampliar uma imagem ou explicar uma ideia em várias etapas.

Claro, eu poderia escrever cada página separadamente e resolver isso quando aparecesse. Mas aí, quando o terceiro artigo precisasse de uma imagem ampliável, talvez eu já tivesse inventado três formas diferentes de fazer a mesma coisa (e nenhuma delas funcionaria direito no celular, é claro).

Então comecei pela [bancada de componentes](/): uma página que reúne as peças, seus estados e alguns exemplos. Ela continua sendo a página inicial por enquanto. Neste artigo quero contar como o site foi tomando forma, os problemas que apareceram pelo caminho e por que alguns detalhes que parecem pequenos acabaram dando bastante trabalho.

## Um blog em Rust? Mais ou menos

O site é feito com [Zola](https://www.getzola.org/), um gerador de sites estáticos escrito em [Rust](https://www.rust-lang.org/). O funcionamento geral é simples: eu escrevo o conteúdo em Markdown, o Zola combina esse conteúdo com os templates e gera arquivos que podem ser servidos como um site.

<div class="two-columns logo-gallery">
	<figure class="frame logo-card">
		<div class="logo-card-image"><img src="https://www.getzola.org/logos/Zola-logo-black.svg" alt="Logotipo do Zola" width="382" height="148" loading="lazy"></div>
		<figcaption><strong>Zola</strong><span>Gera as páginas estáticas a partir do conteúdo e dos templates.</span><a class="inline-link link-arrow" href="https://www.getzola.org/">Conhecer o Zola</a></figcaption>
	</figure>
	<figure class="frame logo-card">
		<div class="logo-card-image"><img src="https://www.rust-lang.org/logos/rust-logo-blk.svg" alt="Logotipo da linguagem Rust" width="144" height="144" loading="lazy"></div>
		<figcaption><strong>Rust</strong><span>É a linguagem em que o gerador foi construído.</span><a class="inline-link link-arrow" href="https://www.rust-lang.org/">Conhecer Rust</a></figcaption>
	</figure>
</div>

Mas note uma diferença: **o Zola ser escrito em Rust não significa que o blog precise ser uma aplicação Rust**. Não preciso de um `main.rs` para cada artigo, nem de um projeto Cargo só para poder publicar uma página. Preciso do gerador e dos arquivos que ele usa. Parece óbvio olhando assim, mas essa distinção ajudou a limpar coisas que não tinham função no projeto.

O conteúdo fica em `content/blog`, os templates em `templates` e os estilos e scripts compartilhados em `static`. Cada artigo tem metadados, como título e data, seguidos pelo texto. O cabeçalho e o rodapé vêm do layout compartilhado; a listagem e a página de leitura têm seus próprios templates.

Qual a vantagem? Se eu mudar o rodapé, não preciso sair procurando cada artigo para fazer a mesma alteração. E, quando for escrever, posso me preocupar mais com o conteúdo do que com a tarefa nobre de copiar um cabeçalho pela décima vez.

Para trabalhar localmente, estes são os comandos principais:

```bash
zola serve
zola check
zola build
```

O primeiro serve o site durante o desenvolvimento, o segundo verifica o projeto e o terceiro gera os arquivos estáticos em `public`. Em linhas gerais, o caminho de um texto até a página é este:

{% <step_demo id="demo-construcao-artigo" title="Do texto ao site" eyebrow="DEMO / CONSTRUÇÃO DO BLOG" description="Navegue pelos botões ou use as setas do teclado com a Demo em foco."> %}
<section class="demo-step" data-demo-step>
	<div class="demo-step-heading">
		<div>
			<p class="eyebrow">ETAPA 01 / CONTEÚDO</p>
			<h4>Começar pelo texto</h4>
		</div>
		<span class="badge rust">Markdown</span>
	</div>
	{{ "```markdown\n+++\ntitle = \"Uma ideia\"\ndate = 2026-12-12\n+++\n\nUm parágrafo para começar.\n```" | markdown | safe }}
	<div class="demo-observation">
		<strong>Observação</strong>
		<p>Os metadados identificam o artigo; o texto vem logo depois, no mesmo arquivo.</p>
	</div>
</section>
<section class="demo-step" data-demo-step hidden>
	<div class="demo-step-heading">
		<div>
			<p class="eyebrow">ETAPA 02 / APARÊNCIA</p>
			<h4>Dar forma às peças</h4>
		</div>
		<span class="badge violet">CSS</span>
	</div>
	{{ "```css\nfieldset {\n    border: 1px solid var(--color-line);\n}\n```" | markdown | safe }}
	<div class="demo-observation">
		<strong>Observação</strong>
		<p>O estilo compartilhado define a apresentação sem misturá-la ao texto de cada artigo.</p>
	</div>
</section>
<section class="demo-step" data-demo-step hidden>
	<div class="demo-step-heading">
		<div>
			<p class="eyebrow">ETAPA 03 / GERAÇÃO</p>
			<h4>Gerar o site</h4>
		</div>
		<span class="badge sage">Zola</span>
	</div>
	{{ "```bash\nzola build\n# O resultado fica em public/\n```" | markdown | safe }}
	<div class="demo-observation">
		<strong>Observação</strong>
		<p>O Zola combina conteúdo e templates e gera os arquivos prontos para publicação.</p>
	</div>
</section>
{% </step_demo> %}

A Demo acima não é uma imagem das etapas: você pode avançar, voltar, usar as setas enquanto ela estiver em foco ou ampliá-la. Vou falar dela mais adiante, porque a ideia de mostrar um processo em etapas também trouxe seus próprios problemas para resolver.

## Primeiro veio a bancada

Por que fazer uma página de debug antes de terminar o blog? Porque um botão sozinho não diz muita coisa. Ele pode parecer bom em repouso e ficar estranho quando pressionado; uma cor pode funcionar em uma superfície clara e desaparecer em outra; uma imagem pode estar bonita até alguém tentar vê-la em uma tela pequena.

A bancada me deu um lugar para colocar essas coisas lado a lado. Nela estão cores, contrastes, tipografia, formulários, blocos de código, diálogos e outros widgets. O objetivo é poder testar cada peça com conteúdos e estados diferentes, sem precisar esperar que um artigo específico tenha um motivo para usar todos eles.

<fieldset class="frame">
	<legend>O CAMINHO ATÉ AQUI</legend>
	<div class="timeline-scroll" aria-label="Etapas da construção do blog; role horizontalmente para explorar">
		<ol class="timeline-horizontal">
			<li><time>01 / ESTRUTURA</time><h4>Colocar o site de pé</h4><p>Configurar o Zola, o layout e a base do caderno.</p><span class="badge rust">Começo</span></li>
			<li><time>02 / LINGUAGEM</time><h4>Definir a aparência</h4><p>Experimentar ferrugem, tons pastéis, tipografia e molduras.</p><span class="badge violet">Visual</span></li>
			<li><time>03 / PEÇAS</time><h4>Testar os widgets</h4><p>Juntar componentes e seus estados em uma página de debug.</p><span class="badge teal">Interação</span></li>
			<li><time>04 / REVISÃO</time><h4>Fazer valer fora dali</h4><p>Separar exemplos de comportamentos reutilizáveis.</p><span class="badge sage">Em evolução</span></li>
		</ol>
	</div>
</fieldset>

Uma escolha que apareceu cedo foi usar `fieldset` como moldura. Ele já serve para agrupar controles relacionados, e a legenda interrompendo a borda dá uma forma interessante de identificar o conjunto. No laboratório, isso também virou um recurso visual para organizar exemplos. A ideia não é colocar uma caixa em volta de cada frase (em algum momento acabaria o espaço para a frase), mas dar um contorno às peças que ganham algo com essa separação.

{% <fieldset title="UMA NOTA SOBRE AS CORES"> %}
Ferrugem é o ponto de partida, mas não precisa pintar a página inteira. Tons pastéis formam as superfícies, enquanto outras cores ajudam a distinguir informações, estados e ações. O tema escuro tem sua própria paleta.
{% </fieldset> %}

Também precisei separar duas coisas que podem parecer iguais: **a cor escolhida e o quanto ela muda em uma interação**. Ferrugem é uma cor; escurecê-la para mostrar que um botão foi pressionado é uma regra de contraste. Se cada botão resolver isso por conta própria, um pode escurecer um pouco, outro pode ficar cinza e um terceiro pode resolver que agora é roxo. Fica difícil entender se são estados diferentes ou apenas três botões que brigaram entre si.

O modo escuro trouxe outra pergunta: basta escurecer o fundo? Não exatamente. Papel, superfícies, texto e contornos precisam continuar distinguíveis entre si. Por isso há valores próprios para os dois temas, e a bancada mostra tanto as cores quanto exemplos de contraste. A preferência escolhida fica no navegador.

## Um texto precisa ser lido, e código também

Um botão e um artigo são lidos da mesma maneira? Nos dois casos há texto, claro, mas a intenção de quem está olhando é diferente. Em um botão, geralmente quero encontrar uma ação e entender rapidamente o que ela faz. Em um artigo, quero acompanhar uma ideia por vários parágrafos. Já no código, além de ler, posso precisar comparar caracteres, recuos e linhas.

Por isso, dividi a tipografia em três papéis: **Nunito para a interface, Timeless Sans para a leitura e OpenMono para o código**. Não é uma regra universal dizendo que uma dessas fontes serve apenas para uma coisa; é uma forma de dar a cada parte do site uma função visual clara.

### Nunito: a interface precisa se apresentar

A Nunito aparece em títulos, botões, navegação e rótulos: lugares em que normalmente há pouco texto, mas esse texto precisa ser encontrado. Suas formas arredondadas dão uma aparência mais amigável à interface, enquanto os diferentes pesos ajudam a construir hierarquia entre um título, um controle e uma informação menor.

Isso também ajuda no equilíbrio visual que eu queria. O site tem molduras, etiquetas, código e vários detalhes técnicos; uma fonte mais suave na interface evita que o conjunto fique com cara de painel de controle de uma nave espacial. Ou melhor, pode até ser uma nave espacial, mas uma em que eu consiga achar o botão de voltar.

### Timeless Sans: espaço para acompanhar uma ideia

Para os textos longos, escolhi Timeless Sans. Gosto de como ela dá ao corpo do artigo uma voz própria, diferente dos títulos e controles, sem sair do lado mais limpo e técnico que eu queria para o blog. A mudança de fonte ajuda a marcar a passagem entre *navegar pelo site* e sentar para ler o que está escrito.

Claro, não é só trocar a fonte e declarar a leitura resolvida. Tamanho, largura da coluna, entrelinha e contraste também influenciam: um parágrafo muito largo ou espremido pode atrapalhar mesmo com uma fonte bonita. A Timeless faz parte desse conjunto de escolhas; a intenção é que ela acompanhe o texto sem disputar atenção com ele.

### OpenMono: quando cada caractere importa

Nos trechos de código, uso OpenMono, uma fonte monoespaçada. Isso quer dizer que seus caracteres ocupam a mesma largura, o que ajuda a manter recuos e colunas alinhados. Em uma linguagem como Python, por exemplo, o recuo não é apenas decorativo; mesmo em outras linguagens, ele ajuda bastante a enxergar a estrutura do trecho.

Uma fonte monoespaçada não torna um código confuso automaticamente compreensível (aí já estaríamos pedindo demais à fonte), mas dá uma base previsível para ler e comparar o que está escrito. A OpenMono também combina com o caráter técnico dos exemplos sem precisar transformar o texto inteiro do blog em código.

As três fontes são carregadas externamente, sem guardar seus arquivos no repositório. Se uma delas não carregar, o navegador usa as alternativas configuradas.

A Timeless trouxe um detalhe interessante: ela é variável, e o itálico está dentro do próprio arquivo. Inicialmente, declarar `font-style: italic` não produziu a inclinação esperada. Foi preciso ajustar a configuração do eixo de itálico da fonte. O negrito, por sua vez, usa um peso mais forte e ferrugem; o itálico ganhou uma cor violeta própria.

Isso parece um detalhe de tipografia, mas é também um exemplo de como uma declaração no CSS e o resultado visível podem não ser a mesma coisa. Se eu disser que uma palavra está em itálico e ela continuar parecendo reta, o leitor não tem obrigação de abrir o inspetor para acreditar em mim.

### O bloco de código não podia ser uma fotografia

Um artigo técnico provavelmente vai precisar de código. O Zola já faz o realce de sintaxe dos blocos em Markdown, então havia uma base boa para começar. Mas faltavam algumas coisas: identificar a linguagem, copiar o trecho e escolher se linhas compridas devem quebrar ou rolar horizontalmente.

A primeira ideia para o botão de copiar acabou ocupando uma linha inteira acima do código. Depois ele foi colocado sobre o canto do bloco, mas havia outra possibilidade: já que existia espaço para uma barra, por que não usá-la também para mostrar a linguagem e o controle de quebra? Assim surgiu o cabeçalho do bloco, com nome, ícone e ações.

O botão de quebra muda a apresentação quando a linha é comprida. O de copiar tenta enviar o texto para a área de transferência e indica o resultado. Se a cópia não estiver disponível, o trecho continua ali para ser selecionado manualmente. O realce ajuda a distinguir as partes do código, enquanto o rótulo ajuda a saber o que se está lendo antes de começar.

Mas o problema mais importante não era a posição do botão. Era outro: **e se o componente só soubesse mostrar os exemplos da bancada?** Um bloco que mostra Rust apenas porque está ligado àquele trecho específico não ajuda muito quando eu quiser escrever outro código em Rust. A linguagem precisa orientar o visual e o realce; o conteúdo precisa continuar sendo de quem escreve o artigo.

Por isso, os exemplos da vitrine são conteúdo como qualquer outro. O comportamento é aplicado aos blocos encontrados na página. Assim, dois trechos da mesma linguagem podem dizer coisas completamente diferentes sem que eu precise cadastrar cada um em uma lista global. A galeria de linguagens da bancada é útil para inspecionar os estilos, mas ela não determina o que posso escrever no blog.

## A Demo: uma etapa de cada vez

Uma barra de progresso, por si só, pode indicar quanto falta para alguma coisa. Mas ela fica mais interessante quando está ligada a uma sequência que realmente tem começo, meio e fim. Daí veio a ideia da Demo: um componente para apresentar etapas com título, conteúdo, observação e, quando fizer sentido, uma etiqueta ou imagem.

O exemplo mais acima mostra o caminho de um texto até o site gerado. Cada etapa tem conteúdo próprio, e os controles mudam a etapa visível. A barra acompanha a posição atual; os botões permitem avançar e voltar; e as setas do teclado também funcionam quando a Demo está em foco.

Parece resolvido? Bom, ainda havia a questão do espaço. Algumas etapas têm mais conteúdo que outras. Se o componente ficar pulando de altura a cada clique, o botão que você estava prestes a apertar pode decidir fazer uma pequena viagem pela página. A Demo foi organizada para manter o tamanho estável entre etapas e tornar essa navegação mais confortável.

Outro ponto foi a direção da animação. Ao avançar, faz sentido perceber que uma etapa sai e a próxima entra; ao voltar, o movimento precisa seguir o sentido contrário. A intenção é comunicar a navegação, não apenas fazer as coisas se mexerem porque podemos. E, se o sistema estiver configurado para movimento reduzido, a troca continua funcionando sem depender dessa animação.

A Demo também pode ser ampliada em um diálogo. Nesse caso, a mesma peça vai para o espaço ampliado e preserva a etapa atual. Ao fechar, ela volta para a página. Isso evita ter duas cópias independentes tentando concordar sobre onde o leitor estava — uma reunião que certamente poderia ter sido um e-mail.

## Imagens: ampliar parece simples, até deixar de ser

Queria que as imagens pudessem aparecer em tamanhos diferentes e que fosse possível examiná-las de perto. O visualizador amplia a imagem, desfoca o fundo e permite fechá-la clicando nela novamente. Também há exemplos circulares, úteis para ícones e imagens pequenas.

Estas duas imagens usam o mesmo visualizador. Clique em uma delas para vê-la ampliada; para voltar, clique novamente na imagem, use o botão de fechar ou pressione Escape.

<div class="image-gallery">
	<figure class="image-card image-card-wide">
		<button type="button" class="image-trigger" data-image-full="https://picsum.photos/id/1015/1600/900" aria-label="Ampliar fotografia de montanhas e rio">
			<img src="https://picsum.photos/id/1015/800/450" width="800" height="450" alt="Rio entre montanhas" loading="lazy">
			<span class="image-zoom" aria-hidden="true">↗</span>
		</button>
		<figcaption><strong>Paisagem</strong><span>Horizontal</span></figcaption>
	</figure>
	<figure class="image-card image-card-wide">
		<button type="button" class="image-trigger" data-image-full="https://picsum.photos/id/1018/1200/1200" aria-label="Ampliar fotografia quadrada de montanhas">
			<img src="https://picsum.photos/id/1018/450/450" width="450" height="450" alt="Paisagem de montanhas" loading="lazy">
			<span class="image-zoom" aria-hidden="true">↗</span>
		</button>
		<figcaption><strong>Paisagem</strong><span>Quadrada</span></figcaption>
	</figure>
</div>

Mas aconteceu uma situação curiosa: eu abria uma imagem, fechava e logo depois abria outra. Enquanto a segunda carregava, a primeira ainda podia aparecer no visualizador. Quando a nova chegava, ela finalmente ocupava o lugar correto. Ou seja, por um instante o site dizia “aqui está sua imagem” e mostrava outra. Tecnicamente uma imagem foi mostrada; só faltou acertar qual.

A solução foi tratar o carregamento como um estado próprio. Antes de pedir a imagem nova, o visualizador esconde e limpa a anterior; enquanto espera, mostra a indicação de carregamento. Se houver erro, ele tem uma mensagem para isso. Também foi necessário cuidar da mudança de posição da página ao abrir e fechar a visualização, para evitar aquele pequeno deslocamento lateral que chama atenção mesmo quando é rápido.

Isso importa para além de fotografias. Um gráfico, uma captura de tela ou um diagrama pode precisar de mais espaço para ser entendido. O leitor deve conseguir ampliar o que está vendo sem perder o contexto do artigo e sem receber uma imagem antiga de brinde.

## Diálogos, selects e coisas que aparecem por cima de outras

O diálogo principal usa o elemento nativo `dialog`. Ele cuida de parte do comportamento que eu teria que montar manualmente, como a abertura modal e o fechamento com Escape. Sobre essa base, o site adiciona seu visual, a animação e os controles de fechar. Na entrada, ele vem de cima; na saída, segue para baixo.

Para os selects, uso [Tom Select](https://tom-select.js.org/), que permite busca e seleção múltipla. E aí apareceu um problema interessante: quando um select estava dentro de um diálogo, a lista de opções podia ficar cortada. A primeira suspeita foi colocá-la no `body`, o que parece razoável quando o problema é um contêiner escondendo conteúdo.

Só que o diálogo modal tem uma camada própria e torna o restante da página inerte. Nesse contexto, colocar a lista fora dele não resolve magicamente: ela pode ficar inacessível ou atrás da camada modal. A solução precisou considerar *onde o select está*: fora do diálogo, a lista pode usar o `body`; dentro dele, ela precisa continuar em um contexto que funcione com o próprio diálogo. De quebra, se a biblioteca não carregar, o select nativo continua disponível.

Esse caso é bom porque mostra a diferença entre o sintoma e a causa. “A lista está cortada” descreve o que eu vejo; não diz, sozinho, qual elemento deve receber a lista. Às vezes a solução para um contêiner comum vira justamente o problema quando entra um diálogo no meio.

Para ver os dois casos, escolha um assunto no select abaixo e depois abra o diálogo: há outro select dentro dele. Os exemplos são locais; nada é enviado para lugar nenhum.

<fieldset class="frame content-frame">
	<legend>EXPERIMENTE OS SELECTS</legend>
	<div class="field">
		<label for="artigo-assunto">Um assunto para explorar</label>
		<select id="artigo-assunto" name="assunto">
			<option value="">Selecione um assunto</option>
			<option value="componentes">Componentes</option>
			<option value="cores">Cores e contrastes</option>
			<option value="imagens">Imagens</option>
			<option value="tipografia">Tipografia</option>
		</select>
		<small>Você pode procurar uma opção digitando.</small>
	</div>
	<div class="spacing-top">
		<button type="button" class="button primary" data-open-dialog="artigo-dialogo">Abrir diálogo ↗</button>
	</div>
</fieldset>

<dialog id="artigo-dialogo" aria-labelledby="artigo-dialogo-titulo" aria-describedby="artigo-dialogo-descricao">
	<div class="dialog-header">
		<span class="eyebrow">ARTIGO / DIÁLOGO</span>
		<button type="button" class="icon-button" data-close-dialog aria-label="Fechar diálogo">×</button>
	</div>
	<h3 id="artigo-dialogo-titulo">Uma opção de cada vez<span class="accent">.</span></h3>
	<p id="artigo-dialogo-descricao">Experimente abrir a lista e escolher um assunto sem sair do diálogo.</p>
	<div class="field">
		<label for="artigo-dialogo-assunto">Assunto dentro do diálogo</label>
		<select id="artigo-dialogo-assunto" name="assunto-dialogo">
			<option value="">Selecione um assunto</option>
			<option value="acessibilidade">Acessibilidade</option>
			<option value="contraste">Contraste</option>
		</select>
	</div>
	<div class="dialog-actions">
		<button type="button" class="button secondary" data-notify="A notificação também aparece com o diálogo aberto.">Mostrar notificação</button>
		<button type="button" class="button primary" data-close-dialog>Fechar</button>
	</div>
</dialog>

Para pequenas explicações e prévias, entrou o [Tippy.js](https://atomiks.github.io/tippyjs/). Uma dica pode trazer texto, uma imagem ou até controles interativos, dependendo do conteúdo. Mas ela não deve esconder informação indispensável que só possa ser descoberta por acaso; é um apoio para a interface, não um lugar secreto onde mora a única instrução importante.

E, já que estamos falando de coisas que aparecem na tela, há as notificações. Elas dão retorno para uma ação e aparecem no canto, inclusive quando a ação acontece em um diálogo. Dá para experimentar uma aqui:

<button type="button" class="button secondary" data-notify="A notificação também funciona dentro de um artigo." data-tooltip="Mostra uma mensagem no canto da tela.">Mostrar notificação</button>

Não é uma grande operação, claro. Mas clicar e receber alguma resposta é melhor do que ficar olhando para o botão e tentando adivinhar se ele fez algo ou se está apenas refletindo sobre a vida.

## A peça precisa funcionar fora da vitrine

Em algum momento, a bancada levantou uma pergunta que parece simples: se eu fiz um widget para um exemplo, consigo usar esse widget em outra página com outro conteúdo?

Se a resposta for não, talvez eu tenha feito uma demonstração bonita, mas ainda não tenha uma peça reutilizável. Isso vale para o bloco de código, para uma Demo e também para uma dica criada por JavaScript depois que a página já carregou.

A organização acabou seguindo essa distinção. O HTML descreve a peça e seu conteúdo; os scripts compartilhados inicializam os comportamentos. Eles foram separados por responsabilidade e reunidos por um ponto de entrada comum. Elementos que já estão na página são inicializados no carregamento, e elementos criados depois podem ser passados às funções dos widgets ou ao inicializador de um contêiner.

Notificações e dicas também têm funções próprias. Isso permite usá-las em situações que não estavam previstas em um exemplo da bancada. A vitrine mostra possibilidades e ajuda a testar; ela não deveria ser dona do conteúdo nem a única página onde a funcionalidade existe.

<aside class="notice sage-notice">
	<strong>Uma pergunta para cada componente</strong>
	<p>Consigo usá-lo em outro lugar, com outro conteúdo, sem alterar o exemplo original? Se não consigo, ainda falta separar a peça da demonstração.</p>
</aside>

É claro que reutilizar não quer dizer que todo componente precisa servir para absolutamente qualquer coisa. Uma Demo de etapas tem uma finalidade; transformá-la em um sistema de planilhas talvez seja uma ambição desnecessária. O importante é que ela aceite etapas diferentes sem que a implementação precise conhecer antecipadamente o texto de cada uma.

## O que o build não mostra sozinho

O Zola verifica e gera o site, mas vários problemas desta história só aparecem quando alguém interage com a página. O select abre e pode ser usado dentro do diálogo? A barra acompanha a etapa correta? A imagem anterior desaparece antes da próxima carregar? O texto continua legível no tema escuro?

Essas perguntas pedem observação no navegador, em tamanhos de tela e estados diferentes. Um componente pode estar presente no HTML e ainda assim ser difícil de usar. Uma animação pode funcionar tecnicamente e, mesmo assim, indicar a direção errada. E uma fonte pode estar declarada em itálico enquanto o resultado parece perfeitamente reto (essa eu já vi acontecer aqui).

Isso também vale para quem prefere menos movimento. As animações precisam ajudar a perceber uma mudança, mas o uso da página não pode depender delas. Os componentes consideram a preferência de movimento reduzido do sistema, e os controles continuam disponíveis.

## E agora?

O site está configurado para **reinhardt.dev.br**, e o Zola gera um [feed RSS](/rss.xml) para acompanhar os artigos. Como o projeto é estático, os formulários da bancada são exemplos locais: eles não enviam dados para um servidor só por existirem. Algumas bibliotecas, fontes e imagens vêm de serviços externos, então seu carregamento também depende desses serviços.

A bancada continua na página inicial, e ainda há espaço para melhorar as peças e descobrir problemas novos. Mas agora existe uma base para escrever e experimentar: posso colocar código, imagens e uma Demo em um artigo sem precisar construir tudo outra vez.

Se quiser explorar os componentes, a [bancada](/) está aberta. Em todo o caso, a ideia é que o blog continue sendo um lugar para escrever — os widgets estão aqui para ajudar a contar a história, não para impedir que ela comece.
