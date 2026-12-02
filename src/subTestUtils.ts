/*---------------------------------------------------------
 * Copyright 2022 The Go Authors. All rights reserved.
 * Licensed under the MIT License. See LICENSE in the project root for license information.
 *--------------------------------------------------------*/

// escapeRegExp escapes regex metacharacters.
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_Expressions#escaping
export function escapeRegExp(v: string) {
	return v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Builds the `gno test -run` pattern for a run of `gno test .` in the package
 * directory. Test functions are matched by exact name. A filetest has no test
 * function: gno names it `<dir>/<file>`, which is `./<file>` here, so its
 * pattern matches the two elements and no `TestXxx`. gno splits the pattern on
 * a top level `|` first, so both kinds can be selected at once.
 *
 * @param functions Names of the test functions to run.
 * @param filetests Base names of the `*_filetest.gno` files to run.
 * @returns The pattern, or undefined to run all tests.
 */
export function gnoTestRunPattern(functions: string[] = [], filetests: string[] = []): string | undefined {
	const patterns = [];
	const topLevel = functions.filter((name) => !name.includes('/'));
	if (topLevel.length) patterns.push(`^(${topLevel.map(escapeRegExp).join('|')})$`);
	for (const name of functions.filter((name) => name.includes('/'))) {
		patterns.push(
			name
				.split('/')
				.map((part) => `^${escapeRegExp(part)}$`)
				.join('/')
		);
	}
	if (filetests.length > 0) {
		patterns.push(`^\\.$/^(${filetests.map(escapeRegExp).join('|')})$`);
	}
	return patterns.length > 0 ? patterns.join('|') : undefined;
}
