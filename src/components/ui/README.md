# AI Children's Book Creator - Design System

## Overview

This design system provides a comprehensive set of reusable React components built with TypeScript and Tailwind CSS. It follows atomic design principles to ensure consistency, maintainability, and scalability across the application.

## Architecture

```
src/components/ui/
├── atoms/           # Basic building blocks
│   ├── Button/
│   └── Input/
├── molecules/       # Composite components
│   ├── Card/
│   ├── Modal/
│   └── FormField/
├── organisms/       # Complex components
├── types.ts         # Shared TypeScript types
└── index.ts         # Barrel exports
```

## Core Principles

1. **Consistency**: All components follow the same patterns for props, styling, and behavior
2. **Accessibility**: Built with ARIA attributes, keyboard navigation, and screen reader support
3. **Performance**: Optimized with React.memo, proper ref forwarding, and efficient re-renders
4. **Type Safety**: Full TypeScript support with comprehensive interfaces
5. **Dark Mode Ready**: All components support dark mode out of the box

## Component Usage

### Button

The Button component supports multiple variants, sizes, and states.

```tsx
import { Button } from '@/components/ui';

// Basic usage
<Button>Click me</Button>

// With variants and props
<Button
  variant="outline"
  size="lg"
  colorScheme="primary"
  leftIcon={<Save />}
  isLoading={loading}
  onClick={handleClick}
>
  Save Changes
</Button>

// All available props
<Button
  variant="solid" | "outline" | "ghost" | "link"
  size="xs" | "sm" | "md" | "lg" | "xl"
  colorScheme="primary" | "secondary" | "danger" | "success" | "warning" | "neutral"
  isLoading={boolean}
  loadingText="Saving..."
  disabled={boolean}
  fullWidth={boolean}
  isRound={boolean}
  leftIcon={<Icon />}
  rightIcon={<Icon />}
  onClick={() => {}}
/>
```

### Input

The Input component provides comprehensive form input functionality with built-in validation states.

```tsx
import { Input } from '@/components/ui';

// Basic usage
<Input
  label="Email Address"
  type="email"
  placeholder="Enter your email"
  required
/>

// With validation and addons
<Input
  label="Price"
  type="number"
  leftAddon="$"
  rightAddon=".00"
  error={errors.price}
  helperText="Enter the book price"
/>

// Password input with show/hide
<Input
  label="Password"
  type="password"
  required
  error={errors.password}
/>

// All available props
<Input
  size="xs" | "sm" | "md" | "lg" | "xl"
  variant="outline" | "filled" | "flushed" | "unstyled"
  label="Field Label"
  error="Error message"
  helperText="Helper text"
  isInvalid={boolean}
  isReadOnly={boolean}
  leftElement={<Icon />}
  rightElement={<Icon />}
  leftAddon="Prefix"
  rightAddon="Suffix"
/>
```

### Card

The Card component provides a flexible container with header, body, and footer sections.

```tsx
import { Card, CardHeader, CardBody, CardFooter } from '@/components/ui';

// Basic card
<Card>
  <CardBody>
    Simple card content
  </CardBody>
</Card>

// Complete card with all sections
<Card variant="elevated" isHoverable isPressable>
  <CardHeader
    avatar={<Avatar src="/user.jpg" />}
    action={<Button size="sm" variant="ghost">Edit</Button>}
  >
    <h3 className="font-semibold">Card Title</h3>
    <p className="text-sm text-gray-500">Subtitle</p>
  </CardHeader>

  <CardBody>
    <p>Card content goes here...</p>
  </CardBody>

  <CardFooter justify="between">
    <span className="text-sm text-gray-500">2 hours ago</span>
    <div className="flex gap-2">
      <Button size="sm" variant="ghost">Cancel</Button>
      <Button size="sm" colorScheme="primary">Save</Button>
    </div>
  </CardFooter>
</Card>
```

### Modal

The Modal component provides a fully accessible dialog with focus management.

```tsx
import { Modal, ModalHeader, ModalBody, ModalFooter } from "@/components/ui";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} size="md">
        <ModalContent>
          <ModalHeader onClose={() => setIsOpen(false)}>
            Create New Story
          </ModalHeader>

          <ModalBody>
            <p>Modal content goes here...</p>
          </ModalBody>

          <ModalFooter>
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button colorScheme="primary">Create</Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}

// With render prop pattern
<Modal isOpen={isOpen} onClose={onClose}>
  {({ onClose }) => (
    <ModalContent>
      <ModalHeader onClose={onClose}>Title</ModalHeader>
      <ModalBody>Content</ModalBody>
    </ModalContent>
  )}
</Modal>;
```

### FormField

The FormField component wraps form inputs with consistent label and error handling.

```tsx
import { FormField } from '@/components/ui';

// As an enhanced Input
<FormField
  label="Story Title"
  name="title"
  placeholder="Enter a title for your story"
  required
  error={errors.title}
  {...register('title')}
/>

// Wrapping custom inputs
<FormField
  label="Story Type"
  error={errors.storyType}
  required
>
  <Select {...register('storyType')}>
    <option value="">Choose a type</option>
    <option value="adventure">Adventure</option>
    <option value="educational">Educational</option>
  </Select>
</FormField>
```

## Migration Guide

### Old Button Component

```tsx
// Before
<button className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700">
  Click me
</button>

// After
<Button colorScheme="primary">Click me</Button>
```

### Old Input Component

```tsx
// Before
<div className="mb-4">
  <label className="block text-sm font-medium mb-2">Email</label>
  <input
    type="email"
    className="w-full px-3 py-2 border rounded focus:ring-2"
  />
  {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
</div>

// After
<FormField
  label="Email"
  type="email"
  error={error}
/>
```

### Old Card Component

```tsx
// Before
<div className="bg-white rounded-lg shadow p-4">
  <h3 className="font-bold mb-2">Title</h3>
  <p>Content</p>
</div>

// After
<Card>
  <CardBody>
    <h3 className="font-bold mb-2">Title</h3>
    <p>Content</p>
  </CardBody>
</Card>
```

## Best Practices

1. **Import from the barrel export**: Always import from `@/components/ui` instead of individual component files
2. **Use semantic color schemes**: Use `danger` for destructive actions, `success` for positive feedback, etc.
3. **Consistent sizing**: Use the same size prop across related components for visual harmony
4. **Accessibility first**: Always provide proper labels, ARIA attributes, and keyboard support
5. **Composition over customization**: Combine components rather than adding excessive custom styles

## TypeScript Support

All components are fully typed with comprehensive interfaces:

```tsx
import type { ButtonProps, InputProps, CardProps } from "@/components/ui";

// Use types for custom components
interface MyButtonProps extends ButtonProps {
  customProp?: string;
}

const MyButton: React.FC<MyButtonProps> = ({ customProp, ...props }) => {
  return <Button {...props} />;
};
```

## Theming

The design system uses Tailwind's color palette with semantic naming:

- **Primary**: Brand colors (indigo)
- **Secondary**: Accent colors (purple)
- **Success**: Positive actions (green)
- **Warning**: Caution states (amber)
- **Danger**: Destructive actions (red)
- **Neutral**: Default states (gray)

All components automatically adapt to dark mode using Tailwind's dark mode classes.

## Contributing

When adding new components:

1. Follow the atomic design structure
2. Include comprehensive TypeScript types
3. Add proper display names for debugging
4. Implement ref forwarding where applicable
5. Include accessibility attributes
6. Support all standard sizes and variants
7. Write usage examples in this README
