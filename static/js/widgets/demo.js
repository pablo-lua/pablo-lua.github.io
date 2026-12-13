import { duracaoMovimento } from './motion.js';
import { criarAnimadorProgresso } from './progress.js';
import { inicializarDialogo } from './dialogs.js';

const demosInicializadas = new WeakSet();

export const inicializarDemo = (container) => {
	if (!(container instanceof Element) || demosInicializadas.has(container)) {
		return;
	}

	const demoEtapas = container.querySelector('[data-step-demo]');
	if (!demoEtapas) {
		return;
	}

	const etapas = Array.from(demoEtapas.querySelectorAll('[data-demo-step]'));
	const anterior = demoEtapas.querySelector('[data-demo-prev]');
	const proximo = demoEtapas.querySelector('[data-demo-next]');
	const contador = demoEtapas.querySelector('[data-demo-counter]');

	const palco = demoEtapas.querySelector('.step-demo-content');
	const progressoDemo = demoEtapas.querySelector('[data-demo-progress]');
	const saidaDemo = demoEtapas.querySelector('[data-demo-output]');
	const dialogo = container.querySelector('[data-step-demo-dialog]');

	const espacoPagina = container.querySelector('[data-step-demo-inline]');
	const espacoDialogo = container.querySelector('[data-step-demo-dialog-slot]');
	const botaoAbrir = demoEtapas.querySelector('[data-demo-open]');
	const botaoFechar = demoEtapas.querySelector('[data-demo-close]');

	if (
		!etapas.length ||
		!anterior ||
		!proximo ||
		!contador ||
		!palco ||
		!progressoDemo ||
		!saidaDemo ||
		!dialogo ||
		!espacoPagina ||
		!espacoDialogo ||
		!botaoAbrir ||
		!botaoFechar
	) {
		return;
	}

	demosInicializadas.add(container);
	inicializarDialogo(dialogo);

	const animarProgresso = criarAnimadorProgresso(progressoDemo, saidaDemo);
	let atual = -1;
	let animacoesEtapas = [];
	const irPara = (indice) => {
		const selecionado = Math.max(0, Math.min(etapas.length - 1, indice));
		if (selecionado === atual) {
			return;
		}

		animacoesEtapas.forEach((animacao) => animacao.cancel());
		animacoesEtapas = [];
		palco.classList.remove('is-transitioning');
		const etapaAnterior = atual;

		if (etapaAnterior >= 0 && etapas[etapaAnterior].contains(document.activeElement)) {
			demoEtapas.focus();
		}

		atual = selecionado;
		const animar = etapaAnterior >= 0 && !matchMedia('(prefers-reduced-motion: reduce)').matches;
		etapas.forEach((etapa, i) => {
			const ativo = i === atual;
			etapa.hidden = !ativo && !(animar && i === etapaAnterior);
			etapa.inert = !ativo;
			if (ativo) {
				etapa.removeAttribute('aria-hidden');
				return;
			}

			etapa.setAttribute('aria-hidden', 'true');
		});

		if (animar) {
			const distancia = Math.max(64, Math.min(240, Math.round(palco.clientWidth * 0.32)));
			const direcao = atual > etapaAnterior ? 1 : -1;
			const opcoes = { duration: duracaoMovimento('long'), easing: 'cubic-bezier(.22, 1, .36, 1)' };
			palco.classList.add('is-transitioning');
			animacoesEtapas[0] = etapas[etapaAnterior].animate(
				[
					{ transform: 'translateX(0)', opacity: 1 },
					{ transform: `translateX(${-distancia * direcao}px)`, opacity: 0 },
				],
				opcoes,
			);

			const entrada = etapas[atual].animate(
				[
					{ transform: `translateX(${distancia * direcao}px)`, opacity: 0 },
					{ transform: 'translateX(0)', opacity: 1 },
				],
				opcoes,
			);

			animacoesEtapas[1] = entrada;
			entrada.onfinish = () => {
				etapas.forEach((etapa, i) => {
					etapa.hidden = i !== atual;
				});

				palco.classList.remove('is-transitioning');
				animacoesEtapas = [];
			};
		}

		contador.textContent = `${String(atual + 1).padStart(2, '0')} / ${String(etapas.length).padStart(2, '0')}`;
		anterior.disabled = atual === 0;
		proximo.disabled = atual === etapas.length - 1;
		if (
			(document.activeElement === anterior && anterior.disabled) ||
			(document.activeElement === proximo && proximo.disabled)
		) {
			demoEtapas.focus();
		}

		animarProgresso(((atual + 1) / etapas.length) * progressoDemo.max);
	};

	irPara(0);
	anterior.addEventListener('click', () => irPara(atual - 1));
	proximo.addEventListener('click', () => irPara(atual + 1));
	demoEtapas.addEventListener('keydown', (evento) => {
		if (
			evento.defaultPrevented ||
			evento.altKey ||
			evento.ctrlKey ||
			evento.metaKey ||
			evento.shiftKey ||
			evento.target.closest('input, textarea, select, [contenteditable="true"], pre')
		) {
			return;
		}

		if (evento.key === 'ArrowRight' || evento.key === 'ArrowLeft') {
			evento.preventDefault();
			irPara(atual + (evento.key === 'ArrowRight' ? 1 : -1));
		}
	});

	botaoAbrir.addEventListener('click', () => {
		espacoDialogo.append(demoEtapas);
		botaoAbrir.hidden = true;
		botaoFechar.hidden = false;
		dialogo.showModal();
		botaoFechar.focus();
	});

	botaoFechar.addEventListener('click', () => dialogo.close());
	dialogo.addEventListener('close', () => {
		espacoPagina.append(demoEtapas);
		botaoAbrir.hidden = false;
		botaoFechar.hidden = true;
		botaoAbrir.focus();
	});
};
