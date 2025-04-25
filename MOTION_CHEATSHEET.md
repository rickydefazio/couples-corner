# Motion for React Cheatsheet for TypeScript Developers

## Core Components

```typescript
import { motion, AnimatePresence } from 'motion/react';

// Basic motion component
<motion.div>...</motion.div>

// For exit animations
<AnimatePresence>
  {isVisible && <motion.div exit={{ opacity: 0 }}>...</motion.div>}
</AnimatePresence>
```

## Animation Props

| Prop          | Purpose            | Example                                             |
| ------------- | ------------------ | --------------------------------------------------- |
| `initial`     | Starting state     | `initial="hidden"` or `initial={{ opacity: 0 }}`    |
| `animate`     | Target state       | `animate="visible"` or `animate={{ opacity: 1 }}`   |
| `exit`        | State when removed | `exit={{ opacity: 0, y: 20 }}`                      |
| `transition`  | How to animate     | `transition={{ duration: 0.3, ease: "easeInOut" }}` |
| `whileHover`  | State during hover | `whileHover={{ scale: 1.1 }}`                       |
| `whileTap`    | State during press | `whileTap={{ scale: 0.95 }}`                        |
| `whileInView` | When in viewport   | `whileInView={{ opacity: 1 }}`                      |
| `viewport`    | Viewport options   | `viewport={{ once: true, amount: 0.5 }}`            |

## Variants

```typescript
// Define
const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
};

// Use
<motion.div
  variants={variants}
  initial="hidden"
  animate="visible"
>
  <motion.h1 variants={variants}>
    Child inherits parent states
  </motion.h1>
</motion.div>
```

## Orchestration

```typescript
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // 0.1s between each child
      delayChildren: 0.2, // 0.2s before any child starts
      when: 'beforeChildren', // Parent animates before children
      // or "afterChildren"     // Parent animates after children
    },
  },
};
```

## Transition Types

```typescript
// Default (tween)
transition: {
  duration: 0.5,
  ease: "easeInOut"  // or [0.4, 0, 0.2, 1] for cubic-bezier
}

// Spring physics
transition: {
  type: "spring",
  stiffness: 100,  // Higher = more rigid
  damping: 10      // Higher = less bouncy
}

// Inertia
transition: {
  type: "inertia",
  velocity: 50
}
```

## Gestures

```typescript
// Drag
<motion.div
  drag
  dragConstraints={{ left: 0, right: 300, top: 0, bottom: 300 }}
  dragElastic={0.5}  // 0 = no elasticity, 1 = maximum elasticity
/>

// Hover
<motion.div whileHover={{ scale: 1.1 }} />

// Tap
<motion.div whileTap={{ scale: 0.9 }} />
```

## Layout Animations

```typescript
// Auto-animate position/size changes
<motion.div layout />

// Animate shared elements
<motion.div layoutId="shared-id" />
```

## Common Patterns

```typescript
// Fade in on scroll
<motion.div
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
/>

// Staggered list animation
<motion.div
  variants={containerVariants}
  initial="hidden"
  animate="visible"
>
  {items.map((item, i) => (
    <motion.div key={i} variants={itemVariants}>
      {item}
    </motion.div>
  ))}
</motion.div>

// Animated page transitions
<AnimatePresence mode="wait">
  <motion.div
    key={router.pathname}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5 }}
  >
    {children}
  </motion.div>
</AnimatePresence>
```

## Tips for React + Next.js + TypeScript

1. Always use TypeScript interfaces for component props
2. Use `AnimatePresence` for route transitions in Next.js
3. For performance, use `layout` sparingly on complex layouts
4. Use the `useAnimation` hook for programmatic control
5. For server components, import motion as `'use client'` at the top

Remember that variants should be defined outside component functions to prevent recreating them on every render.
