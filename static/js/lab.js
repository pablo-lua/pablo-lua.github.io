(() => {
	'use strict';

	const estilos = getComputedStyle(document.documentElement);
	const token = (nome) => estilos.getPropertyValue(nome).trim();
	const hexParaHsl = (hex) => {
		if (!/^#[\da-f]{6}$/i.test(hex)) {
			return '';
		}

		const [r, g, b] = hex
			.slice(1)
			.match(/.{2}/g)
			.map((x) => parseInt(x, 16) / 255);

		const max = Math.max(r, g, b),
			min = Math.min(r, g, b),
			delta = max - min;

		const claridade = (max + min) / 2;
		const saturacao = delta === 0 ? 0 : delta / (1 - Math.abs(2 * claridade - 1));
		let matiz = 0;
		if (delta) {
			if (max === r) {
				matiz = ((g - b) / delta) % 6;
			} else if (max === g) {
				matiz = (b - r) / delta + 2;
			} else {
				matiz = (r - g) / delta + 4;
			}

			matiz = (matiz * 60 + 360) % 360;
		}

		return `hsl(${Math.round(matiz)} ${Math.round(saturacao * 100)}% ${Math.round(claridade * 100)}%)`;
	};

	const renderizarTokens = () => {
		document.querySelectorAll('[data-color]').forEach((item) => {
			const valor = token(item.dataset.color);
			item.querySelector('[data-value]').textContent = valor.toUpperCase();
			let hsl = item.querySelector('.color-hsl');
			if (!hsl) {
				const valores = document.createElement('span');
				valores.className = 'color-values';
				const hex = item.querySelector('[data-value]');
				hex.before(valores);
				valores.append(hex);
				hsl = document.createElement('span');
				hsl.className = 'color-hsl';
				valores.append(hsl);
			}

			hsl.textContent = hexParaHsl(valor);
		});

		document.querySelectorAll('[data-token]').forEach((item) => {
			item.querySelector('[data-value]').textContent = token(item.dataset.token);
		});

		renderizarContrastes();
	};

	// Calcula o contraste sem arredondar antes de compará-lo aos limites WCAG.
	const luminancia = (hex) => {
		const linear = hex
			.replace('#', '')
			.match(/.{2}/g)
			.map((parte) => parseInt(parte, 16) / 255)
			.map((canal) => (canal <= 0.04045 ? canal / 12.92 : ((canal + 0.055) / 1.055) ** 2.4));

		return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
	};

	const renderizarContrastes = () =>
		document.querySelectorAll('[data-foreground][data-background]').forEach((card) => {
			const primeiroPlano = token(card.dataset.foreground);
			const fundo = token(card.dataset.background);
			if (!/^#[\da-f]{6}$/i.test(primeiroPlano) || !/^#[\da-f]{6}$/i.test(fundo)) {
				card.querySelector('[data-ratio]').textContent = 'Cor não suportada para cálculo';
				return;
			}

			const primeiro = luminancia(primeiroPlano);
			const segundo = luminancia(fundo);
			const proporcao = (Math.max(primeiro, segundo) + 0.05) / (Math.min(primeiro, segundo) + 0.05);
			card.querySelector('[data-ratio]').textContent =
				`${proporcao.toFixed(2).replace('.', ',')}:1`;

			card.querySelector('[data-grade]').textContent =
				proporcao >= 7
					? 'AAA · texto normal'
					: proporcao >= 4.5
						? 'AA · texto normal'
						: proporcao >= 3
							? 'AA · texto grande'
							: 'Abaixo de AA';
		});

	const formulario = document.getElementById('demo-form');
	if (formulario) {
		const feedback = document.getElementById('form-feedback');
		formulario.addEventListener('submit', (evento) => {
			evento.preventDefault();
			feedback.textContent = 'Formulário válido! Esta demonstração não envia dados.';
		});

		formulario.addEventListener('reset', () => {
			feedback.textContent = 'Demonstração local: nenhum dado é enviado.';
		});
	}

	renderizarTokens();
	document.addEventListener('themechange', renderizarTokens);
	const dicaAcoes = document.querySelector('[data-tippy-actions]');
	document.addEventListener('click', (evento) => {
		const acao = evento.target.closest('[data-image-action]');
		if (!acao || !dicaAcoes?._tippy) {
			return;
		}

		document.getElementById('image-action-feedback').textContent = acao.dataset.imageAction;
		dicaAcoes._tippy.hide();
		dicaAcoes.focus();
	});

	if (typeof window.tippy !== 'function') {
		const feedback = document.getElementById('image-action-feedback');
		if (feedback) {
			feedback.textContent =
				'As dicas estão indisponíveis enquanto o Tippy não puder ser carregado.';
		}
	}
})();
