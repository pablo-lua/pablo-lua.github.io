const duracaoMovimento = (tipo) => {
	const token = getComputedStyle(document.documentElement)
		.getPropertyValue(`--motion-${tipo}`)
		.trim();

	const valor = parseFloat(token);
	if (!Number.isFinite(valor)) {
		return tipo === 'long' ? 500 : 300;
	}

	return token.endsWith('ms') ? valor : token.endsWith('s') ? valor * 1000 : valor;
};

export { duracaoMovimento };
