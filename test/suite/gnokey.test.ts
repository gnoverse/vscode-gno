import * as assert from 'assert';
import * as vscode from 'vscode';
import { gnokeyError, txFlags } from '../../src/gnokey';

suite('gnokey', () => {
	test('passes the configured broadcast flag explicitly', async () => {
		const uri = vscode.Uri.file('/tmp/realm.gno');
		const config = vscode.workspace.getConfiguration('gno', uri);
		const previous = config.inspect('makeTx')?.globalValue;
		try {
			for (const broadcast of [false, true]) {
				await config.update('makeTx', { broadcast }, vscode.ConfigurationTarget.Global);
				const flags = txFlags({ name: 'local', chainId: 'dev', remote: 'localhost' }, uri);
				assert.deepStrictEqual(
					flags.filter((flag) => flag.startsWith('-broadcast')),
					[`-broadcast=${broadcast}`]
				);
			}
		} finally {
			await config.update('makeTx', previous, vscode.ConfigurationTarget.Global);
		}
	});

	test('gnokey errors', () => {
		const tx = [
			'--= Error =--',
			'Data: internal error',
			'Msg Traces:',
			'    0  github.com/gnolang/gno/tm2/pkg/errors/errors.go:103 - deliver transaction failed: log:recovered: bad int',
			'stack:',
			'--= /Error =--'
		].join('\n');
		assert.strictEqual(gnokeyError(tx), 'deliver transaction failed: log:recovered: bad int');
		assert.strictEqual(
			gnokeyError('pkg:0:0: name Nope not declared:\n--- preprocess stack ---'),
			'pkg:0:0: name Nope not declared:'
		);
		const nested = [
			'--= Error =--',
			'Msg Traces:',
			'    0  github.com/gnolang/gno/tm2/pkg/errors/errors.go:103 - deliver transaction failed: log:--= Error =--',
			'Msg Traces:',
			'    0  gno/gno.land/pkg/sdk/vm/errors.go:80 - package already exists: gno.land/r/demo/foo',
			'Stack Trace:',
			'    0  gno/tm2/pkg/errors/errors.go:93'
		].join('\n');
		assert.strictEqual(gnokeyError(nested), 'package already exists: gno.land/r/demo/foo');
		assert.strictEqual(gnokeyError('\n'), undefined);
	});
});
