// Proves the configs compile what they should and refuse what they should:
//   1. test/base: strict code compiles on base.json.
//   2. test/strict: code that breaks each strict option fails with that option's error.
//   3. test/angular: angular.json resolves to base.json's options plus Angular's.
import { execFileSync } from 'node:child_process';

const tsc = (args) => {
  try {
    return { ok: true, output: execFileSync('npx', ['tsc', ...args], { encoding: 'utf8' }) };
  } catch (error) {
    return { ok: false, output: `${error.stdout ?? ''}${error.stderr ?? ''}` };
  }
};

let failed = false;
const fail = (message) => {
  console.error(message);
  failed = true;
};

const base = tsc(['-p', 'test/base']);
if (!base.ok) {
  fail(`test/base should compile:\n${base.output}`);
}

const strict = tsc(['-p', 'test/strict']);
const expected = {
  TS7006: 'strict (noImplicitAny)',
  TS7030: 'noImplicitReturns',
  TS4111: 'noPropertyAccessFromIndexSignature',
  TS4114: 'noImplicitOverride',
};
if (strict.ok) {
  fail('test/strict should fail to compile');
}
for (const [code, option] of Object.entries(expected)) {
  if (!strict.output.includes(code)) {
    fail(`test/strict: expected ${code} from ${option}`);
  }
}

const angular = JSON.parse(tsc(['-p', 'test/angular', '--showConfig']).output);
const options = angular.compilerOptions ?? {};
if (options.strict !== true || options.experimentalDecorators !== true) {
  fail(
    `angular.json should keep base.json's strict and add experimentalDecorators: ${JSON.stringify(options)}`,
  );
}

if (failed) {
  process.exit(1);
}
console.log('The configs compile strict code and refuse what each strict option forbids.');
