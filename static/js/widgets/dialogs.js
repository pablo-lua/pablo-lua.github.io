const aberturasInicializadas = new WeakSet();
const dialogosInicializados = new WeakSet();

export const inicializarAberturaDialogo = (botao) => {
	if (!(botao instanceof Element) || aberturasInicializadas.has(botao)) {
		return;
	}

	aberturasInicializadas.add(botao);
	botao.addEventListener('click', () => {
		const dialogo = document.getElementById(botao.dataset.openDialog);
		if (!dialogo || dialogo.open) {
			return;
		}

		inicializarDialogo(dialogo);
		dialogo.showModal();
	});
};

export const inicializarDialogo = (dialogo) => {
	if (!(dialogo instanceof HTMLDialogElement) || dialogosInicializados.has(dialogo)) {
		return;
	}

	dialogosInicializados.add(dialogo);
	dialogo.addEventListener('click', (evento) => {
		const fechar = evento.target.closest('[data-close-dialog]');
		if (fechar && fechar.closest('dialog') === dialogo) {
			dialogo.close();
			return;
		}

		if (evento.target !== dialogo) {
			return;
		}

		const limites = dialogo.getBoundingClientRect();
		if (
			evento.clientX < limites.left ||
			evento.clientX > limites.right ||
			evento.clientY < limites.top ||
			evento.clientY > limites.bottom
		) {
			dialogo.close();
		}
	});
};
