import * as assert from 'assert';
import { crossingFuncs } from '../../src/gnoRealmFuncs';

suite('realm crossing functions', () => {
	test('finds exported crossing functions with their params', () => {
		const src = [
			'package counter',
			'func Incr(cur realm) int { return 0 }',
			'func Add(_ realm, a, b int, name string) {}',
			'func Multi(',
			'\tcur realm, // caller',
			'\tn int,',
			') {}',
			'func Reset(realm) {}',
			'func Call(realm, string) {}',
			'func private(cur realm) {}',
			'func NotCrossing(n int) {}',
			'func (s *T) Method(cur realm) {}'
		].join('\n');
		assert.deepStrictEqual(
			crossingFuncs(src).map((f) => [f.name, f.params]),
			[
				['Incr', []],
				[
					'Add',
					[
						{ name: 'a', type: 'int' },
						{ name: 'b', type: 'int' },
						{ name: 'name', type: 'string' }
					]
				],
				['Multi', [{ name: 'n', type: 'int' }]],
				['Reset', []],
				['Call', [{ name: 'arg1', type: 'string' }]]
			]
		);
		assert.strictEqual(crossingFuncs(src)[0].offset, src.indexOf('func Incr'));
	});
});
