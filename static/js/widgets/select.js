// Preserve o select nativo caso a biblioteca externa não esteja disponível.
export const inicializarSelect = (select) => {
	if (!(select instanceof HTMLSelectElement) || select.hasAttribute('data-native-select')) {
		return null;
	}

	if (select.tomselect) {
		return select.tomselect;
	}

	if (typeof window.TomSelect !== 'function') {
		return null;
	}

	const controle = new window.TomSelect(select, {
		maxOptions: null,
		// Um diálogo modal torna inertes os elementos fora dele, mesmo no body.
		dropdownParent: select.closest('dialog') ? undefined : 'body',
		hideSelected: select.multiple,
		plugins: select.multiple ? { remove_button: { title: 'Remover opção' } } : {},
		sortField: [{ field: '$order' }],
		render: { no_results: () => '<div class="no-results">Nenhum resultado encontrado.</div>' },
	});

	select.form?.addEventListener('reset', () => {
		setTimeout(() => controle.sync(), 0);
	});

	return controle;
};
