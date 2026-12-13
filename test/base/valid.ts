// Strict code that compiles under base.json.
export interface Shopper {
  readonly id: number;
  readonly name: string;
}

export function greet(shopper: Shopper): string {
  return `Hello, ${shopper.name}`;
}
