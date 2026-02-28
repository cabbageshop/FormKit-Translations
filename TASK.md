# Task: FormKit Translation Experiment

## Objective
Experiment with FormKit's translation system to allow customers to update form labels and placeholders without exposing or modifying the underlying FormKit JSON/SFC schemas.

## Background
Providing customers with the ability to customize their forms usually involves complex UI for schema manipulation. By using FormKit's i18n/translation layer, we can treat labels and placeholders as "keys" and let customers provide their own "locale" or override file, keeping the structural schema immutable and safe.

## Roadmap

### Phase 1: Setup
- [x] Scaffold Vue 3 + TypeScript + Vite project using `pnpm`.
- [x] Configure Tailwind CSS.
- [x] Setup ESLint with `eslint-plugin-vue`.
- [x] Install and configure `@formkit/vue`.

### Phase 2: Core Implementation
- [x] Define a standard FormKit schema using translation keys (e.g., `label: '$t(first_name)'`).
- [x] Implement a custom FormKit "locale" that contains customer-specific text.
- [x] Create a mechanism to dynamically switch or merge these translations at runtime.

### Phase 3: Experimentation
- [x] Test overriding default FormKit validation messages.
- [x] Explore fetching translation sets from an external API/JSON file. (Simulated via reactive object)
- [x] Create a simple "Editor" interface to demonstrate how a customer would update these strings.

### Phase 4: Playwright
- [x] Install Playwright
- [x] Create tests that use semantic locators that use the FormKit "locale" to find label locators

## Success Criteria
- Form labels and placeholders update immediately when the translation set changes.
- The FormKit schema remains clean of customer-specific strings.
- Implementation is type-safe and follows Vue 3 best practices.
