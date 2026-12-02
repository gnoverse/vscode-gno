/**
 * An exported crossing function of a realm, `func F(cur realm, ...)`, which
 * `gnokey maketx call` can call.
 */
export interface CrossingFunc {
	name: string;
	/** Parameters after `cur realm`, such as `n int`. */
	params: { name: string; type: string }[];
	/** Offset of `func` in the source. */
	offset: number;
}

/**
 * Returns the exported crossing functions declared at the top level of `src`.
 */
export function crossingFuncs(src: string): CrossingFunc[] {
	const funcs: CrossingFunc[] = [];
	// Mask comments and literals without moving the CodeLens offsets.
	const code = src.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\/|`[^`]*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/g, (token) =>
		token.replace(/[^\n]/g, ' ')
	);
	for (const m of code.matchAll(/^func\s+([A-Z]\w*)\s*\(\s*(?:(\w+)\s+)?realm\s*(?:,([^)]*))?\)/gm)) {
		funcs.push({ name: m[1], params: parseParams(m[3] ?? '', !!m[2]), offset: m.index! });
	}
	return funcs;
}

/** Parses Go parameters such as `a, b string, n int` into named types. */
function parseParams(list: string, named: boolean): { name: string; type: string }[] {
	const params: { name: string; type: string }[] = [];
	let pending: string[] = [];
	for (const part of list.split(',').map((p) => p.trim())) {
		if (!part) {
			continue;
		}
		if (!named) {
			params.push({ name: `arg${params.length + 1}`, type: part });
			continue;
		}
		const [name, ...type] = part.split(/\s+/);
		pending.push(name);
		if (type.length) {
			params.push(...pending.map((n) => ({ name: n, type: type.join(' ') })));
			pending = [];
		}
	}
	return params;
}
