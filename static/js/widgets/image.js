import { inicializarDialogo } from './dialogs.js';

const visualizadoresInicializados = new WeakSet();
const imagensInicializadas = new WeakSet();

export const inicializarVisualizadorImagem = (dialogo) => {
	if (!(dialogo instanceof HTMLDialogElement)) {
		return false;
	}

	if (visualizadoresInicializados.has(dialogo)) {
		return true;
	}

	if (
		!dialogo.querySelector('[data-image-viewer-image]') ||
		!dialogo.querySelector('[data-image-error]') ||
		!dialogo.querySelector('[data-image-loading]') ||
		!dialogo.querySelector('[data-image-caption]')
	) {
		return false;
	}

	visualizadoresInicializados.add(dialogo);
	inicializarDialogo(dialogo);
	dialogo.querySelector('[data-image-viewer-image]').addEventListener('click', () => dialogo.close());
	dialogo.querySelector('[data-image-viewer-image]').addEventListener('load', () => {
		dialogo.querySelector('[data-image-loading]').hidden = true;
		dialogo.querySelector('[data-image-error]').hidden = true;
		dialogo.querySelector('[data-image-viewer-image]').hidden = false;
	});

	dialogo.querySelector('[data-image-viewer-image]').addEventListener('error', () => {
		dialogo.querySelector('[data-image-loading]').hidden = true;
		dialogo.querySelector('[data-image-viewer-image]').hidden = true;
		dialogo.querySelector('[data-image-error]').hidden = false;
	});

	return true;
};

export const inicializarImagem = (botao, dialogo = document.querySelector('[data-image-viewer]')) => {
	if (!(botao instanceof Element) || imagensInicializadas.has(botao)) {
		return;
	}

	const imagem = botao.querySelector('img');
	if (!imagem || !inicializarVisualizadorImagem(dialogo)) {
		return;
	}

	imagensInicializadas.add(botao);
	imagem.addEventListener('error', () => {
		imagem.hidden = true;
		if (botao.querySelector('.image-load-error')) {
			return;
		}

		const mensagem = document.createElement('span');
		mensagem.className = 'image-load-error';
		mensagem.textContent = 'Imagem indisponível';
		botao.append(mensagem);
	});

	botao.addEventListener('click', () => {
		dialogo.querySelector('[data-image-viewer-image]').hidden = true;
		dialogo.querySelector('[data-image-loading]').hidden = false;
		dialogo.querySelector('[data-image-error]').hidden = true;
		dialogo.querySelector('[data-image-viewer-image]').removeAttribute('src');
		dialogo.querySelector('[data-image-viewer-image]').alt = imagem.alt;

		dialogo.querySelector('[data-image-caption]').textContent =
			botao.closest('figure')?.querySelector('figcaption')?.textContent.trim() || imagem.alt;

		dialogo.querySelector('[data-image-viewer-image]').src = botao.dataset.imageFull;
		if (!dialogo.open) {
			dialogo.showModal();
		}
	});
};
