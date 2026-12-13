import { duracaoMovimento } from './motion.js';

// A função também pode ser importada por qualquer módulo do site.
export const lancarNotificacao = (mensagem, { variante = '', origem = null } = {}) => {
	if (typeof mensagem !== 'string' || !mensagem.trim()) {
		return;
	}

	const dialogo = origem?.closest('dialog[open]') || document.querySelector('dialog:modal');
	let regiao =
		dialogo?.querySelector(':scope > [data-notification-region]') ||
		(!dialogo && document.querySelector('body > [data-notification-region]'));

	if (!regiao) {
		regiao = document.createElement('div');
		regiao.className = `notification-region${dialogo ? ' notification-region--dialog' : ''}`;
		regiao.dataset.notificationRegion = '';
		regiao.setAttribute('aria-live', 'polite');
		regiao.setAttribute('aria-relevant', 'additions');

		if (dialogo && typeof regiao.showPopover === 'function') {
			regiao.setAttribute('popover', 'manual');
			dialogo.addEventListener('close', () => {
				if (regiao.matches(':popover-open')) {
					regiao.hidePopover();
				}

				regiao.replaceChildren();
			});
		} else if (dialogo) {
			regiao.classList.add('notification-region--fallback');
		}

		(dialogo || document.body).append(regiao);
	}

	if (regiao.hasAttribute('popover') && !regiao.matches(':popover-open')) {
		regiao.showPopover();
	}

	const notificacao = document.createElement('div');
	notificacao.className = 'notification';
	if (
		['success', 'info', 'warning', 'danger', 'special'].includes(variante)
	) {
		notificacao.classList.add(`intent-${variante}`);
	}

	const indicador = document.createElement('span');
	indicador.className = 'notification-indicator';
	indicador.setAttribute('aria-hidden', 'true');

	const texto = document.createElement('span');
	texto.className = 'notification-message';
	texto.textContent = mensagem;

	const fechar = document.createElement('button');
	fechar.type = 'button';
	fechar.className = 'notification-close';
	fechar.setAttribute('aria-label', 'Fechar notificação');
	fechar.textContent = '×';

	notificacao.append(indicador, texto, fechar);

	let temporizador;
	let saindo = false;
	const removerNotificacao = () => {
		clearTimeout(temporizador);
		notificacao.remove();
		if (
			!regiao.children.length &&
			regiao.hasAttribute('popover') &&
			regiao.matches(':popover-open')
		) {
			regiao.hidePopover();
		}
	};

	const dispensar = () => {
		if (saindo) {
			return;
		}

		saindo = true;
		clearTimeout(temporizador);

		if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
			removerNotificacao();
			return;
		}

		notificacao.classList.add('is-leaving');
		notificacao.addEventListener('animationend', removerNotificacao, { once: true });
		temporizador = setTimeout(removerNotificacao, duracaoMovimento('short') + 100);
	};

	const dispensarAutomaticamente = () => {
		if (notificacao.contains(document.activeElement) || notificacao.matches(':hover')) {
			temporizador = setTimeout(dispensarAutomaticamente, 1000);
			return;
		}

		dispensar();
	};

	fechar.addEventListener('click', dispensar);
	requestAnimationFrame(() => {
		while (regiao.children.length >= 3) {
			regiao.firstElementChild.remove();
		}

		regiao.append(notificacao);
		temporizador = setTimeout(dispensarAutomaticamente, 6000);
	});
};

const acionadoresInicializados = new WeakSet();

export const inicializarAcionadorNotificacao = (acionador) => {
	if (!(acionador instanceof Element) || acionadoresInicializados.has(acionador)) {
		return;
	}

	acionadoresInicializados.add(acionador);
	acionador.addEventListener('click', () => {
		if (acionador.disabled || !acionador.dataset.notify) {
			return;
		}

		lancarNotificacao(acionador.dataset.notify, {
			variante: acionador.dataset.notifyVariant,
			origem: acionador,
		});
	});
};
