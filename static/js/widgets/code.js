import { duracaoMovimento } from './motion.js';
import { inicializarSelect } from './select.js';

const aliases = {
	shellscript: 'bash',
	sh: 'bash',
	'c++': 'cpp',
	'c#': 'csharp',
	cs: 'csharp',
	pwsh: 'powershell',
	ps1: 'powershell',
	batch: 'bat',
	cmd: 'bat',
	plain: 'texto',
};

const nomes = {
	rust: 'Rust',
	javascript: 'JavaScript',
	typescript: 'TypeScript',
	python: 'Python',
	c: 'C',
	cpp: 'C++',
	csharp: 'C#',
	r: 'R',
	ruby: 'Ruby',
	blood: 'Blood',
	bash: 'Bash',
	powershell: 'PowerShell',
	bat: 'Batch',
	sql: 'SQL',
	go: 'Go',
	lua: 'Lua',
	php: 'PHP',
	kotlin: 'Kotlin',
	swift: 'Swift',
	html: 'HTML',
	css: 'CSS',
	xml: 'XML',
	json: 'JSON',
	yaml: 'YAML',
	toml: 'TOML',
	texto: 'Texto',
};

const identificarLinguagem = (codigo) => {
	const detectada = (
		codigo.dataset.lang ||
		[...codigo.classList].find((nome) => nome.startsWith('language-'))?.slice('language-'.length) ||
		'texto'
	).toLowerCase();

	return (aliases[detectada] || detectada).replace(/[^a-z0-9-]/g, '') || 'texto';
};

export const inicializarCodigo = (codigo) => {
	if (!(codigo instanceof Element) || !codigo.matches('pre > code')) {
		return;
	}

	if (codigo.parentElement.parentElement?.classList.contains('code-block')) {
		return;
	}

	const envoltorio = document.createElement('div');
	envoltorio.className = 'code-block';
	codigo.parentElement.before(envoltorio);
	envoltorio.append(codigo.parentElement);

	const linguagem = identificarLinguagem(codigo);

	envoltorio.classList.add(`language-${linguagem}`);

	const barra = document.createElement('div');
	barra.className = 'code-toolbar';

	const rotulo = document.createElement('span');
	rotulo.className = 'code-language';
	rotulo.textContent = nomes[linguagem] || linguagem;

	const acoes = document.createElement('div');
	acoes.className = 'code-actions';

	const quebra = document.createElement('button');
	quebra.type = 'button';
	quebra.className = 'code-action wrap-code';
	quebra.title = 'Ativar quebra de linha';
	quebra.setAttribute('aria-label', quebra.title);
	quebra.setAttribute('aria-pressed', 'false');
	quebra.innerHTML = `
		<span class="icon-state-stack" aria-hidden="true">
			<svg class="wrap-icon wrap-icon--off" viewBox="0 0 24 24" focusable="false">
				<path d="M4 6h16M4 10h12a4 4 0 0 1 0 8h-5m0 0 3-3m-3 3 3 3M4 14h4"></path>
			</svg>
			<svg class="wrap-icon wrap-icon--on" viewBox="0 0 24 24" focusable="false">
				<path d="M4 6h16M4 18h16M3 12h18M6 9l-3 3 3 3M18 9l3 3-3 3"></path>
			</svg>
		</span>`;

	let animacaoAltura;
	quebra.addEventListener('click', () => {
		const alturaInicial = envoltorio.getBoundingClientRect().height;
		animacaoAltura?.cancel();
		const ativo = envoltorio.classList.toggle('is-wrapped');
		quebra.setAttribute('aria-pressed', String(ativo));
		quebra.title = ativo ? 'Desativar quebra de linha' : 'Ativar quebra de linha';
		quebra.setAttribute('aria-label', quebra.title);

		const alturaFinal = envoltorio.getBoundingClientRect().height;
		if (alturaInicial !== alturaFinal && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
			animacaoAltura = envoltorio.animate(
				[{ height: `${alturaInicial}px` }, { height: `${alturaFinal}px` }],
				{ duration: duracaoMovimento('long'), easing: 'ease-in-out' },
			);

			animacaoAltura.onfinish = () => {
				animacaoAltura = null;
			};
		}
	});

	acoes.append(quebra);
	barra.append(rotulo, acoes);
	envoltorio.prepend(barra);

	const botao = document.createElement('button');
	botao.type = 'button';
	botao.className = 'code-action copy-code';
	botao.setAttribute('aria-label', 'Copiar trecho de código');
	botao.title = 'Copiar trecho de código';
	botao.innerHTML = `
		<span class="icon-state-stack" aria-hidden="true">
			<svg class="copy-icon copy-icon--copy" viewBox="0 0 24 24" focusable="false">
				<rect x="8" y="8" width="12" height="12" rx="2"></rect>
				<path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"></path>
			</svg>
			<svg class="copy-icon copy-icon--check" viewBox="0 0 24 24" focusable="false">
				<path d="m5 12 4 4L19 6"></path>
			</svg>
		</span>`;

	acoes.append(botao);

	const status = document.createElement('span');
	status.className = 'sr-only';
	status.setAttribute('role', 'status');
	envoltorio.append(status);

	let temporizadorReset;
	let tentativaCopia = 0;
	botao.addEventListener('click', async () => {
		const tentativa = ++tentativaCopia;
		clearTimeout(temporizadorReset);
		try {
			if (!navigator.clipboard?.writeText) {
				throw new Error('Área de transferência indisponível');
			}

			await navigator.clipboard.writeText(codigo.textContent);
			if (tentativa !== tentativaCopia) {
				return;
			}

			botao.classList.add('is-copied');
			botao.title = 'Código copiado';
			status.textContent = 'Código copiado.';
		} catch (_) {
			if (tentativa !== tentativaCopia) {
				return;
			}

			botao.classList.remove('is-copied');
			botao.title = 'Não foi possível copiar';
			status.textContent = 'Não foi possível copiar. Selecione o código manualmente.';
		}

		temporizadorReset = setTimeout(() => {
			botao.classList.remove('is-copied');
			botao.title = 'Copiar trecho de código';
			status.textContent = '';
		}, 2500);
	});
};

const galeriasInicializadas = new WeakSet();

export const inicializarGaleriaCodigo = (galeria) => {
	if (!(galeria instanceof Element) || galeriasInicializadas.has(galeria)) {
		return;
	}

	const select = galeria.querySelector('[data-code-language-select]');
	if (!select) {
		return;
	}

	const fontes = galeria.querySelector('[data-code-language-sources]');
	if (fontes) {
		const codigos = fontes.querySelectorAll(':scope > pre > code, :scope > .code-block > pre > code');
		if (!codigos.length) {
			return;
		}

		const contagem = new Map();
		if (select.tomselect) {
			select.tomselect.clear(true);
			select.tomselect.clearOptions();
		}

		select.replaceChildren();
		codigos.forEach((codigo) => {
			const linguagem = identificarLinguagem(codigo);
			const numero = (contagem.get(linguagem) || 0) + 1;
			contagem.set(linguagem, numero);

			const valor = numero === 1 ? linguagem : `${linguagem}-${numero}`;
			const painel = document.createElement('div');
			painel.className = 'code-gallery-example';
			painel.dataset.codeLanguageExample = valor;

			const bloco = codigo.closest('.code-block') || codigo.parentElement;
			bloco.before(painel);
			painel.append(bloco);
			inicializarCodigo(codigo);

			const opcao = document.createElement('option');
			opcao.value = valor;
			opcao.textContent = `${nomes[linguagem] || linguagem}${numero > 1 ? ` · ${numero}` : ''}`;
			select.append(opcao);
		});

		select.value = galeria.dataset.codeLanguageDefault || select.options[0].value;
		if (!select.value) {
			select.selectedIndex = 0;
		}

		select.disabled = false;
		if (select.tomselect) {
			select.tomselect.sync();
			select.tomselect.enable();
		}
	}

	const exemplos = galeria.querySelectorAll('[data-code-language-example]');
	if (!exemplos.length) {
		return;
	}

	galeriasInicializadas.add(galeria);
	inicializarSelect(select);
	galeria.querySelectorAll('pre > code').forEach(inicializarCodigo);

	const atualizar = () =>
		exemplos.forEach((exemplo) => {
			exemplo.hidden = exemplo.dataset.codeLanguageExample !== select.value;
		});

	select.addEventListener('change', atualizar);
	atualizar();
};
