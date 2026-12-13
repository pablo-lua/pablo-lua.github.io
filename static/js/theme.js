(() => {
	let tema;
	try {
		tema = localStorage.getItem('reinhardt-theme');
	} catch (_) {
		// A interface continua funcionando sem armazenamento local.
	}

	if (tema !== 'light' && tema !== 'dark') {
		tema = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
	}

	document.documentElement.dataset.theme = tema;
	for (const modo of ['light', 'dark']) {
		const folha = document.getElementById(`syntax-${modo}`);
		if (folha) {
			folha.media = tema === modo ? 'all' : 'not all';
		}
	}
})();
