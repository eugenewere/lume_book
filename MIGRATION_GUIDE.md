# Design System Migration Guide

## Overview

This guide provides step-by-step instructions for migrating existing components to use the new design system. The migration should be done incrementally, one feature at a time, to minimize disruption.

## Migration Priority

Based on component usage analysis, migrate in this order:

1. **Phase 1 - Core UI Components** (Week 1)

   - Replace all Button instances
   - Replace all Input/form fields
   - Replace basic containers with Card

2. **Phase 2 - Feature Components** (Week 2)

   - StoryCreation flow
   - BookCatalog components
   - ChildProfile components

3. **Phase 3 - Complex Features** (Week 3)

   - PricingTiers
   - Editor components
   - Modal/Dialog replacements

4. **Phase 4 - Polish** (Week 4)
   - Layout components
   - Navigation
   - Remaining edge cases

## Component Migration Examples

### Button Migration

```tsx
// OLD: Custom button with inline styles
<button
  className="bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 disabled:opacity-50"
  onClick={handleClick}
  disabled={loading}
>
  {loading ? "Loading..." : "Submit"}
</button>;

// NEW: Using Button component
import { Button } from "@/components/ui";

<Button
  colorScheme="primary"
  onClick={handleClick}
  isLoading={loading}
  loadingText="Loading..."
>
  Submit
</Button>;
```

### Input Migration

```tsx
// OLD: Manual input with error handling
<div className="mb-4">
  <label
    htmlFor="email"
    className="block text-sm font-medium text-gray-700 mb-1"
  >
    Email Address
    <span className="text-red-500">*</span>
  </label>
  <input
    id="email"
    type="email"
    className={`w-full px-3 py-2 border rounded-md ${
      errors.email ? "border-red-500" : "border-gray-300"
    }`}
    {...register("email")}
  />
  {errors.email && (
    <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
  )}
</div>;

// NEW: Using FormField component
import { FormField } from "@/components/ui";

<FormField
  label="Email Address"
  type="email"
  required
  error={errors.email?.message}
  {...register("email")}
/>;
```

### Card Migration

```tsx
// OLD: Custom card styling
<div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
  <h3 className="text-lg font-semibold mb-2">{title}</h3>
  <p className="text-gray-600">{description}</p>
  <div className="mt-4 flex justify-end">
    <button className="text-primary-600 hover:text-primary-700">
      Learn More
    </button>
  </div>
</div>;

// NEW: Using Card components
import { Card, CardBody, CardFooter, Button } from "@/components/ui";

<Card variant="elevated" isHoverable>
  <CardBody>
    <h3 className="text-lg font-semibold mb-2">{title}</h3>
    <p className="text-gray-600">{description}</p>
  </CardBody>
  <CardFooter>
    <Button variant="link" colorScheme="primary">
      Learn More
    </Button>
  </CardFooter>
</Card>;
```

### Modal Migration

```tsx
// OLD: Custom modal implementation
{
  showModal && (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={closeModal}
      />
      <div className="relative min-h-screen flex items-center justify-center p-4">
        <div className="relative bg-white rounded-lg max-w-md w-full p-6">
          <button className="absolute top-4 right-4" onClick={closeModal}>
            <X size={20} />
          </button>
          <h2 className="text-xl font-bold mb-4">{title}</h2>
          <div>{content}</div>
          <div className="mt-6 flex justify-end gap-3">
            <button onClick={closeModal}>Cancel</button>
            <button onClick={handleConfirm}>Confirm</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// NEW: Using Modal components
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
} from "@/components/ui";

<Modal isOpen={showModal} onClose={closeModal}>
  <ModalContent>
    <ModalHeader onClose={closeModal}>{title}</ModalHeader>
    <ModalBody>{content}</ModalBody>
    <ModalFooter>
      <Button variant="ghost" onClick={closeModal}>
        Cancel
      </Button>
      <Button colorScheme="primary" onClick={handleConfirm}>
        Confirm
      </Button>
    </ModalFooter>
  </ModalContent>
</Modal>;
```

## Feature-Specific Migration

### StoryCreation Components

1. **StorySelectionStep.tsx**

   - Replace custom cards with `<Card>` components
   - Use `<Button>` for all actions
   - Apply consistent spacing with design tokens

2. **CustomizeStoryStep**

   - Replace form inputs with `<FormField>`
   - Use `<Card>` for section containers
   - Implement proper form validation with the new components

3. **AuthRequiredComponent.tsx** (Already migrated as example)
   - Shows proper usage of Button variants
   - Demonstrates Card with custom styling
   - Uses icon integration

### BookCatalog Components

1. Replace book cards with standardized `<Card>` components
2. Use consistent `<Button>` components for actions
3. Implement loading states with `isLoading` prop

### ChildProfile Components

1. Replace form elements with `<FormField>` components
2. Use `<Modal>` for photo upload dialogs
3. Standardize profile cards with `<Card>` components

## Best Practices During Migration

### 1. Import Management

```tsx
// ❌ Don't import from individual files
import { Button } from "@/components/ui/atoms/Button/Button";

// ✅ Do import from the barrel export
import { Button } from "@/components/ui";
```

### 2. Props Migration

```tsx
// ❌ Don't mix old class patterns
<Button className="bg-primary-600 hover:bg-primary-700">

// ✅ Do use component props
<Button colorScheme="primary">
```

### 3. Consistent Sizing

```tsx
// ❌ Don't mix size systems
<Button size="lg">Large</Button>
<Input className="h-12">

// ✅ Do use consistent size props
<Button size="lg">Large</Button>
<Input size="lg">
```

### 4. Form Handling

```tsx
// ❌ Don't manually handle errors
<input {...register("name")} />;
{
  errors.name && <span>{errors.name.message}</span>;
}

// ✅ Do use FormField
<FormField error={errors.name?.message} {...register("name")} />;
```

## Testing Strategy

1. **Visual Regression Testing**

   - Screenshot before migration
   - Screenshot after migration
   - Compare for visual differences

2. **Functional Testing**

   - Ensure all interactions work as before
   - Test keyboard navigation
   - Verify form submissions

3. **Accessibility Testing**
   - Run axe-core tests
   - Test with screen readers
   - Verify keyboard navigation

## Rollback Strategy

If issues arise during migration:

1. Each component migration should be in a separate commit
2. Use feature flags to toggle between old/new components
3. Keep old components until migration is verified in production

```tsx
const UseNewDesignSystem = process.env.REACT_APP_NEW_DESIGN_SYSTEM === "true";

return UseNewDesignSystem ? (
  <Button colorScheme="primary">Click</Button>
) : (
  <button className="old-button-class">Click</button>
);
```

## Common Pitfalls

1. **Forgetting TypeScript types**: Always import and use proper types
2. **Mixing styling systems**: Don't add Tailwind classes that conflict with component styles
3. **Ignoring accessibility**: Ensure all migrated components maintain accessibility features
4. **Breaking responsive design**: Test all screen sizes after migration

## Support

- Review the design system documentation at `/src/components/ui/README.md`
- Check component examples in the documentation
- Ask in the team chat for migration questions
- Create issues for any missing components or features

## Checklist

For each component migration:

- [ ] Identify all instances of the old component
- [ ] Replace with new design system component
- [ ] Update imports to use barrel export
- [ ] Remove old component code
- [ ] Test functionality
- [ ] Test responsive design
- [ ] Test accessibility
- [ ] Update any component-specific documentation
- [ ] Commit with clear message: "Migrate [Component] to design system"
