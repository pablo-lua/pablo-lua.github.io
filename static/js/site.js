import { definirTema, inicializarAlternadorTema } from './widgets/theme.js';
import { inicializarSelect } from './widgets/select.js';
import { inicializarCodigo, inicializarGaleriaCodigo } from './widgets/code.js';
import { inicializarDetalhes } from './widgets/details.js';
import { criarAnimadorProgresso, inicializarProgresso } from './widgets/progress.js';
import { inicializarDemo } from './widgets/demo.js';
import { inicializarImagem, inicializarVisualizadorImagem } from './widgets/image.js';
import { inicializarAcionadorNotificacao, lancarNotificacao } from './widgets/notifications.js';
import { inicializarAbas } from './widgets/tabs.js';
import { criarDica } from './widgets/tooltips.js';
import { inicializarAberturaDialogo, inicializarDialogo } from './widgets/dialogs.js';

export {
	criarAnimadorProgresso,
	criarDica,
	definirTema,
	inicializarAbas,
	inicializarAcionadorNotificacao,
	inicializarAlternadorTema,
	inicializarAberturaDialogo,
	inicializarCodigo,
	inicializarDemo,
	inicializarDetalhes,
	inicializarDialogo,
	inicializarGaleriaCodigo,
	inicializarImagem,
	inicializarProgresso,
	inicializarSelect,
	inicializarVisualizadorImagem,
	lancarNotificacao,
};

// Inclui a própria raiz, para que uma única peça também possa ser inicializada.
const elementos = (raiz, seletor) => {
	const encontrados = Array.from(raiz.querySelectorAll(seletor));
	if (raiz instanceof Element && raiz.matches(seletor)) {
		encontrados.unshift(raiz);
	}

	return encontrados;
};

export const inicializarWidgets = (raiz = document) => {
	if (!raiz || typeof raiz.querySelectorAll !== 'function') {
		return;
	}

	elementos(raiz, '[data-alternar-tema], #theme-toggle').forEach(inicializarAlternadorTema);
	elementos(raiz, '[data-code-language-gallery]').forEach(inicializarGaleriaCodigo);
	elementos(raiz, 'select:not([data-native-select])').forEach(inicializarSelect);
	elementos(raiz, 'pre > code').forEach(inicializarCodigo);
	elementos(raiz, 'details').forEach(inicializarDetalhes);
	elementos(raiz, '[data-progress-widget]').forEach(inicializarProgresso);
	elementos(raiz, '[data-step-demo-container]').forEach(inicializarDemo);
	elementos(raiz, '[data-image-viewer]').forEach(inicializarVisualizadorImagem);
	elementos(raiz, '[data-image-full]').forEach((imagem) => inicializarImagem(imagem));
	elementos(raiz, '[data-notify]').forEach(inicializarAcionadorNotificacao);
	elementos(raiz, '[data-tabs]').forEach(inicializarAbas);
	elementos(raiz, '[data-tooltip], [data-tooltip-template]').forEach((elemento) => {
		criarDica(elemento);
	});
	elementos(raiz, '[data-open-dialog]').forEach(inicializarAberturaDialogo);
	elementos(raiz, 'dialog').forEach(inicializarDialogo);
};

definirTema(document.documentElement.dataset.theme || 'light', false);
inicializarWidgets();
