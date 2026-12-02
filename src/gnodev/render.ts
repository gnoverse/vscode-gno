/**
 * Returns the gnoweb URL path that renders `Render(renderPath)` of the realm
 * with module path `module`, such as `/r/demo/foo:bar` for `gno.land/r/demo/foo`
 * and `bar`, or undefined if the module is not a realm.
 */
export function renderUrlPath(module: string, renderPath: string): string | undefined {
	const realm = /^[^/]+(\/r\/[^\s]+)$/.exec(module)?.[1];
	if (!realm) {
		return undefined;
	}
	return renderPath ? `${realm}:${encodeURI(renderPath)}` : realm;
}

/**
 * Returns the package path of the directory at `relDir` below the module
 * with path `module`, such as `gno.land/r/demo/foo/sub` for `sub`.
 */
export function packagePath(module: string, relDir: string): string {
	return [module, ...relDir.split(/[\\/]/).filter(Boolean)].join('/');
}

/** Embed only pages served by this gnodev instance. */
export function gnowebHtml(url: string, serverUrl: string): string {
	const target = new URL(url);
	if (!['http:', 'https:'].includes(target.protocol) || target.origin !== new URL(serverUrl).origin) {
		return '';
	}
	const escapeAttribute = (value: string) =>
		value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
	return `<!DOCTYPE html>
<html>
<head>
	<meta charset="UTF-8">
	<meta http-equiv="Content-Security-Policy" content="default-src 'none'; frame-src ${escapeAttribute(target.origin)}; style-src 'unsafe-inline';">
	<style>html, body, iframe { width: 100%; height: 100%; margin: 0; padding: 0; border: none; overflow: hidden; } iframe { background: white; }</style>
</head>
<body>
	<iframe src="${escapeAttribute(target.href)}" sandbox="allow-scripts allow-forms allow-same-origin"></iframe>
</body>
</html>`;
}
