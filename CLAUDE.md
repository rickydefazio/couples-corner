# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Core Development Principles

- Prioritize maintainable, readable code over clever solutions
- Explain reasoning when making code suggestions to facilitate learning
- Follow functional React component patterns with proper hook usage
- Implement features incrementally with clear separation of concerns

## Build Commands

- `pnpm run dev` - Start development server with turbopack
- `pnpm run build` - Build the application
- `pnpm run start` - Start production server
- `pnpm run lint` - Run ESLint

## Code Style Guidelines

- Use TypeScript with strict typing and proper interfaces/types for all components and functions
- React 19 functional components with named exports
- Next.js 15+ App Router conventions ('use client' directive)
- Single quotes for strings (prettier config)
- Tailwind CSS for styling with prettier-plugin-tailwindcss
- Path aliases: import from '@/_' not '../_'
- Framer Motion for animations
- Mobile-first responsive design
- Semantic HTML with proper accessibility attributes
- Component organization follows atomic design principles

## Component Development

- Create reusable UI components for common elements (buttons, cards, etc.)
- Implement proper loading and error states for async operations
- Add ARIA labels and roles for accessibility
- Use semantic HTML elements
- Include proper prop validation with TypeScript
- Add JSDoc comments for complex component logic
- TypeScript interfaces for props and data structures
- React hooks follow best practices (useCallback, useMemo)
- Error boundaries for robust error handling

## Performance & User Experience

- Optimize animations and effects for smooth performance
- Implement proper loading states and error boundaries
- Ensure accurate time calculations for relationship milestones
- Consider offline capabilities for core features
- Optimize images and assets for fast loading
- Implement proper SEO meta tags for public server-rendered pages

## Animation Guidelines

- Use Framer Motion for complex animations
- Implement reduced motion preferences
- Ensure animations don't impact core functionality
- Consider performance impact of concurrent animations
- Use consistent animation timing and easing

## Feature Development Guidelines

- Consider premium vs free tier implications in feature development
- Add comprehensive TypeScript interfaces/types for all data structures
- Include proper error handling for date calculations and user inputs
- Implement proper state management for relationship data
- Consider data persistence strategy
- Test critical functions and responsive layouts
