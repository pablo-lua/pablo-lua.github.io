import { duracaoMovimento } from './motion.js';

const criarAnimadorProgresso = (progresso, saida) => {
	let quadroAnimacao = 0;
	const definirProgresso = (valor) => {
		progresso.value = valor;
		const porcentagem = Math.round((valor / progresso.max) * 100);
		saida.value = `${porcentagem}%`;
		progresso.textContent = `${porcentagem}%`;
	};

	return (destino) => {
		destino = Math.min(progresso.max, Math.max(0, destino));
		cancelAnimationFrame(quadroAnimacao);
		const inicio = progresso.value;
		if (matchMedia('(prefers-reduced-motion: reduce)').matches || inicio === destino) {
			definirProgresso(destino);
			return;
		}

		const inicioAnimacao = performance.now();
		const duracao = duracaoMovimento('long');
		const animar = (agora) => {
			const decorrido = Math.min((agora - inicioAnimacao) / duracao, 1);
			definirProgresso(inicio + (destino - inicio) * (1 - (1 - decorrido) ** 3));
			if (decorrido < 1) {
				quadroAnimacao = requestAnimationFrame(animar);
			}
		};

		quadroAnimacao = requestAnimationFrame(animar);
	};
};

export { criarAnimadorProgresso };

const progressosInicializados = new WeakSet();

export const inicializarProgresso = (componente) => {
	if (!(componente instanceof Element) || progressosInicializados.has(componente)) {
		return;
	}

	const progresso = componente.querySelector('[data-progress-bar]');
	const saida = componente.querySelector('[data-progress-output]');
	if (!progresso || !saida) {
		return;
	}

	progressosInicializados.add(componente);

	let destino = progresso.value;
	const animarProgresso = criarAnimadorProgresso(progresso, saida);
	componente.querySelectorAll('[data-progress]').forEach((botao) => {
		botao.addEventListener('click', () => {
			destino = Math.min(progresso.max, Math.max(0, destino + Number(botao.dataset.progress)));
			animarProgresso(destino);
		});
	});
};
