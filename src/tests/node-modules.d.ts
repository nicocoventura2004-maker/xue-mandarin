// Types minimaux des modules Node utilisés par les tests (évite d'ajouter @types/node à l'app).
declare module 'node:fs' {
  export function readFileSync(path: string, encoding: 'utf8'): string
  export function readdirSync(path: string): string[]
}
declare module 'node:vm' {
  export function runInNewContext(code: string, context: Record<string, unknown>): unknown
}
