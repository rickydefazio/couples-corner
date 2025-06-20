# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Test Commands
- `pnpm dev` - Start dev server with Turbopack
- `pnpm test` - Run all tests with Vitest
- `pnpm test __tests__/utils.test.ts` - Run specific test file
- `pnpm test -t "test name"` - Run tests matching pattern
- `pnpm lint` - Check for linting issues
- `pnpm lint:fix` - Fix linting issues
- `pnpm format:prettier` - Format code with Prettier

## Code Style Guidelines
- TypeScript with strict typing and proper interfaces
- React functional components with hooks (avoid classes)
- Next.js 15+ App Router patterns with proper server/client components
- Tailwind CSS for styling with `cn` utility for class merging
- Import order: React/Next → External → Internal → Types
- Use absolute imports with `@/` prefix
- Organize components using atomic design principles
- Use vitest + RTL for testing core functionality
- Use proper motion/react patterns for animations
- Error handling: use try/catch blocks and log errors appropriately
- JSDoc comments for complex logic