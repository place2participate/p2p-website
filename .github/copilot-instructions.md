# Website Development Instructions

## 1. Project Overview

This project is a modern, static website built using:

- TypeScript
- React
- HTML5
- CSS3
- Vite
- GitHub Pages for initial hosting

The website must be:

- Simple to develop and maintain
- Visually consistent with its defined brand
- Built using reusable components
- Responsive and accessible
- Structured for future extensibility
- Designed with pragmatic Hexagonal Architecture
- Guided by Domain-Driven Design (DDD) principles
- Deployable as a static website

The initial implementation must remain lightweight.

Do not introduce unnecessary frameworks, dependencies,
infrastructure, or architectural complexity.

The architecture should support future capabilities without
requiring them to be implemented prematurely.


## 2. Core Engineering Principles

Follow these principles in priority order:

1. Simplicity
2. Maintainability
3. Consistency
4. Reusability
5. Separation of concerns
6. Testability
7. Extensibility
8. Performance

Prefer straightforward, readable solutions over elaborate
abstractions.

Apply SOLID principles where they provide genuine value.

Follow DRY (Don't Repeat Yourself), but avoid premature
abstraction.

Follow YAGNI (You Aren't Gonna Need It).

Do not introduce architectural patterns merely to satisfy
a theoretical design preference.

Every abstraction should have a clear purpose.


## 3. Technology Standards

### Language

Use TypeScript throughout the application.

- Enable strict TypeScript checking.
- Avoid the `any` type.
- Prefer explicit types for public interfaces.
- Prefer interfaces for contracts.
- Prefer type aliases for unions and compositions.
- Use readonly properties where appropriate.
- Prefer named exports.

### React

Use modern React with functional components.

- Use hooks where appropriate.
- Keep components small and focused.
- Prefer composition over inheritance.
- Avoid unnecessary state.
- Avoid unnecessary useEffect usage.
- Avoid complex state-management libraries initially.
