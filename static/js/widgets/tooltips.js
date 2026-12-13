import { duracaoMovimento } from './motion.js';

export const criarDica = (elemento, { conteudo, interativa, rotulo } = {}) => {
	if (!(elemento instanceof Element)) {
		return null;
	}

	if (elemento._tippy) {
		return elemento._tippy;
	}

	if (conteudo === undefined && elemento.dataset.tooltipTemplate) {
		conteudo = document
			.getElementById(elemento.dataset.tooltipTemplate)
			?.content.firstElementChild?.cloneNode(true);
	}

	conteudo = conteudo ?? elemento.dataset.tooltip;
	interativa = interativa ?? elemento.hasAttribute('data-tooltip-interactive');
	rotulo = rotulo ?? elemento.dataset.tooltipLabel ?? 'Opções';

	if (!conteudo) {
		return null;
	}

	if (typeof window.tippy !== 'function') {
		if (typeof conteudo === 'string') {
			elemento.title = conteudo;
			return null;
		}

		elemento.disabled = true;
		elemento.title = 'Dica indisponível.';
		return null;
	}

	let dica;
	const aoTeclarNoElemento = (evento) => {
		if (evento.key === 'Escape') {
			dica.hide();
		}
	};

	const aoTeclarNoConteudo = (evento) => {
		if (evento.key !== 'Escape') {
			return;
		}

		evento.preventDefault();
		dica.hide();
		elemento.focus();
	};

	const opcoes = {
		theme: 'reinhardt',
		maxWidth: 320,
		duration: matchMedia('(prefers-reduced-motion: reduce)').matches
			? 0
			: [duracaoMovimento('short'), duracaoMovimento('short')],
		offset: [0, 10],
		content: conteudo,
		trigger: interativa ? 'click' : 'mouseenter focus',
		delay: interativa ? 0 : [100, 50],
		interactive: interativa,
		onDestroy: () => {
			elemento.removeEventListener('keydown', aoTeclarNoElemento);
			if (interativa && conteudo instanceof Element) {
				conteudo.removeEventListener('keydown', aoTeclarNoConteudo);
			}
		},
	};

	if (interativa) {
		Object.assign(opcoes, {
			appendTo: 'parent',
			role: 'dialog',
			aria: { content: null, expanded: false },
			onCreate: (instancia) => instancia.popper.setAttribute('aria-label', rotulo),
			onShow: () => elemento.setAttribute('aria-expanded', 'true'),
			onHide: () => elemento.setAttribute('aria-expanded', 'false'),
		});
	}

	dica = window.tippy(elemento, opcoes);
	elemento.addEventListener('keydown', aoTeclarNoElemento);

	if (interativa && conteudo instanceof Element) {
		conteudo.addEventListener('keydown', aoTeclarNoConteudo);
	}

	return dica;
};

