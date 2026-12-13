import { duracaoMovimento } from './motion.js';

const abasInicializadas = new WeakSet();

export const inicializarAbas = (container) => {
	if (!(container instanceof Element) || abasInicializadas.has(container)) {
		return;
	}

	const paineis = Array.from(container.querySelectorAll('[data-tab-panel]')).filter(
		(panel) => panel.closest('[data-tabs]') === container,
	);

	const botoesValidos = Array.from(container.querySelectorAll('[data-tab]')).filter(
		(botao) =>
			botao.closest('[data-tabs]') === container &&
			paineis.some((panel) => panel.id === botao.getAttribute('aria-controls')),
	);

	if (!botoesValidos.length) {
		return;
	}

	abasInicializadas.add(container);

	let animacaoAltura;
	const select = (botao, animar = false) => {
		const alturaInicial = container.getBoundingClientRect().height;
		animacaoAltura?.cancel();
		container.classList.remove('tabs--animating');
		botoesValidos.forEach((item) => item.setAttribute('aria-pressed', String(item === botao)));
		paineis.forEach((panel) => {
			panel.hidden = panel.id !== botao.getAttribute('aria-controls');
		});

		const alturaFinal = container.getBoundingClientRect().height;
		if (
			animar &&
			alturaInicial !== alturaFinal &&
			!matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			container.classList.add('tabs--animating');
			animacaoAltura = container.animate(
				[{ height: `${alturaInicial}px` }, { height: `${alturaFinal}px` }],
				{ duration: duracaoMovimento('long'), easing: 'ease-in-out' },
			);

			animacaoAltura.onfinish = () => {
				container.classList.remove('tabs--animating');
				animacaoAltura = null;
			};
		}
	};

	botoesValidos.forEach((botao) => botao.addEventListener('click', () => select(botao, true)));
	select(
		botoesValidos.find((botao) => botao.getAttribute('aria-pressed') === 'true') ||
			botoesValidos[0],
	);
};
