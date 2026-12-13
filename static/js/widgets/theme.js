import { duracaoMovimento } from './motion.js';

const atualizarAlternador = (alternadorTema, tema) => {
	alternadorTema.textContent = tema === 'dark' ? '☀' : '☾';
	alternadorTema.setAttribute(
		'aria-label',
		tema === 'dark' ? 'Alternar para tema claro' : 'Alternar para tema escuro',
	);

	alternadorTema.title = alternadorTema.getAttribute('aria-label');
};

export const definirTema = (tema, persistir = true) => {
	document.documentElement.dataset.theme = tema;
	document.querySelectorAll('[data-alternar-tema], #theme-toggle').forEach((alternadorTema) => {
		atualizarAlternador(alternadorTema, tema);
	});

	if (persistir) {
		try {
			localStorage.setItem('reinhardt-theme', tema);
		} catch (_) {
			// A interface continua funcionando sem armazenamento local.
		}
	}

	for (const modo of ['light', 'dark']) {
		const folha = document.getElementById(`syntax-${modo}`);
		if (folha) {
			folha.media = tema === modo ? 'all' : 'not all';
		}
	}

	document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: tema } }));
};

let temporizadorTema;
const alternadoresInicializados = new WeakSet();

export const inicializarAlternadorTema = (alternadorTema) => {
	if (!(alternadorTema instanceof Element) || alternadoresInicializados.has(alternadorTema)) {
		return;
	}

	alternadoresInicializados.add(alternadorTema);
	atualizarAlternador(alternadorTema, document.documentElement.dataset.theme || 'light');
	alternadorTema.addEventListener('click', () => {
		clearTimeout(temporizadorTema);
		if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
			document.documentElement.classList.add('theme-transitioning');
			// Aplica as regras de transição antes da troca, mesmo em cliques rápidos.
			void document.body.offsetWidth;
			temporizadorTema = setTimeout(
				() => document.documentElement.classList.remove('theme-transitioning'),
				duracaoMovimento('short') + 50,
			);
		} else {
			document.documentElement.classList.remove('theme-transitioning');
		}

		definirTema(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');
	});
};
