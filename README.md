# @redakas/tsconfig

Shared strict TypeScript configuration.

```bash
npm install --save-dev @redakas/tsconfig
```

```jsonc
// tsconfig.json of an Angular app
{
  "extends": "@redakas/tsconfig/angular.json",
  "compilerOptions": {
    "paths": { "@app/*": ["./src/app/*"] }, // your own paths stay here
  },
  "files": [],
  "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.spec.json" }],
}
```

| File           | What it adds                                                                                                                                                                                                 |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `base.json`    | `strict`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `noFallthroughCasesInSwitch`, `isolatedModules`, `skipLibCheck`; `ES2022`, `module: preserve` (a bundler decides) |
| `angular.json` | `base.json`, plus decorators, `importHelpers`, and Angular's strict compiler options (`strictTemplates`, `strictInjectionParameters`, `strictInputAccessModifiers`)                                          |

`include`, `files`, `references`, `types` and `paths` stay in each project: TypeScript resolves them
relative to the file that declares them.

Copied from Cartly's `frontend/tsconfig.json`.
