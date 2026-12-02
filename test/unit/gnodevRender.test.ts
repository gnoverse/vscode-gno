import * as assert from 'assert';
import { gnowebHtml, packagePath, renderUrlPath } from '../../src/gnodev/render';

suite('gnodev render', () => {
	test('embeds a quoted URL as a single attribute on the server origin', () => {
		const base = 'http://localhost:8888';
		const html = gnowebHtml(base + '/r/demo/a"b?x=1&y=2', base);
		assert.ok(html.includes('src="http://localhost:8888/r/demo/a%22b?x=1&amp;y=2"'));
		assert.strictEqual(gnowebHtml('https://example.org', base), '');
	});

	test('realm home', () => {
		assert.strictEqual(renderUrlPath('gno.land/r/demo/foo', ''), '/r/demo/foo');
	});

	test('render path', () => {
		assert.strictEqual(renderUrlPath('gno.land/r/demo/foo', 'bar/baz?x=1'), '/r/demo/foo:bar/baz?x=1');
		assert.strictEqual(renderUrlPath('gno.land/r/demo/foo', 'a b'), '/r/demo/foo:a%20b');
	});

	test('not a realm', () => {
		assert.strictEqual(renderUrlPath('gno.land/p/demo/avl', ''), undefined);
		assert.strictEqual(renderUrlPath('r/demo/foo', ''), undefined);
	});

	test('package path below the module', () => {
		assert.strictEqual(packagePath('gno.land/r/demo/foo', ''), 'gno.land/r/demo/foo');
		assert.strictEqual(packagePath('gno.land/r/demo/foo', 'sub'), 'gno.land/r/demo/foo/sub');
		assert.strictEqual(packagePath('gno.land/r/demo/foo', 'a/b'), 'gno.land/r/demo/foo/a/b');
		assert.strictEqual(packagePath('gno.land/r/demo/foo', 'a\\b'), 'gno.land/r/demo/foo/a/b');
	});
});
