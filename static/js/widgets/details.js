import { duracaoMovimento } from './motion.js';

const detalhesInicializados = new WeakSet();

export const inicializarDetalhes = (detalhes) => {
	if (!(detalhes instanceof Element) || detalhesInicializados.has(detalhes)) {
		return;
	}

	const sumario = detalhes.querySelector('summary');
	const conteudo = detalhes.querySelector('.details-content');
	if (!sumario || !conteudo) {
		return;
	}

	detalhesInicializados.add(detalhes);

	let animacao;
	sumario.addEventListener('click', (evento) => {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			return;
		}

		evento.preventDefault();
		const fechando = detalhes.open && !detalhes.dataset.closing;
		const alturaInicial = conteudo.getBoundingClientRect().height;
		if (animacao) {
			animacao.cancel();
		}

		detalhes.dataset.closing = fechando ? 'true' : '';
		detalhes.open = true;
		const alturaFinal = fechando ? 0 : conteudo.scrollHeight;
		animacao = conteudo.animate(
			[
				{ height: `${alturaInicial}px`, opacity: fechando ? 1 : 0 },
				{ height: `${alturaFinal}px`, opacity: fechando ? 0 : 1 },
			],
			{ duration: duracaoMovimento('long'), easing: 'ease-in-out' },
		);

		animacao.onfinish = () => {
			if (fechando) {
				detalhes.open = false;
			}

			delete detalhes.dataset.closing;
			animacao = null;
		};
	});
};
