# Tech Stack: FormKit Translations Experiment

This project experiments with using FormKit's translation system to allow customers to update form labels and placeholders without modifying the underlying FormKit schema.

## Core Technologies
- **Framework:** [Vue 3](https://vuejs.org/) (Composition API)
- **Form Engine:** [FormKit](https://formkit.com/)
- **Build Tool:** [Vite](https://vitejs.dev/)
- **Package Manager:** [pnpm](https://pnpm.io/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Linting:** [ESLint](https://eslint.org/) with [eslint-plugin-vue](https://eslint.vuejs.org/)

## Translation Strategy
- **Externalized Content:** Labels and placeholders are managed as structured translation keys rather than hardcoded strings in the schema.
- **FormKit i18n:** Leveraging FormKit's built-in internationalization support to override default messages or provide custom "locales" that represent customer-specific content.
- **Dynamic Loading:** Ability to fetch and apply translation sets at runtime, enabling customers to update text through a separate management interface.

## Project Goals
- Decouple form structure (schema) from form content (labels/placeholders).
- Provide a safe mechanism for non-technical users to customize form presentation.
- Maintain type-safety and developer productivity using TypeScript and FormKit.

## Checkpoints
- After implementing a feature lint and typecheck using `pnpm lint` & `pnpm typecheck`
- Before refactoring offer to commit changes. 
