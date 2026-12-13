// Breaks one strict option per declaration; test/check.mjs expects each one's error.

// strict (noImplicitAny): TS7006
export function untyped(value) {
  return value;
}

// noImplicitReturns: TS7030
export function sometimes(flag: boolean): number | undefined {
  if (flag) {
    return 1;
  }
}

// noPropertyAccessFromIndexSignature: TS4111
export function read(values: Record<string, number>): number | undefined {
  return values.total;
}

class Base {
  describe(): string {
    return 'base';
  }
}

// noImplicitOverride: TS4114
export class Derived extends Base {
  describe(): string {
    return 'derived';
  }
}
