# Detailed Migration Plan - AI Children's Book Creator

## Phase 1: Design System Components ✅ COMPLETE

- ✅ Badge component
- ✅ Select component
- ✅ TextArea component
- ✅ Spinner component

## Phase 2: Form Components Migration

### 2.1 Form Controllers (3 files)

- [ ] `src/components/forms/controllers/ControlledInput.tsx` → Use design system Input
- [ ] `src/components/forms/controllers/ControlledSelect.tsx` → Use design system Select
- [ ] `src/components/forms/controllers/ControlledTextArea.tsx` → Use design system TextArea

### 2.2 Login Forms (2 files)

- [ ] `src/components/forms/login/ManualSignUpForm.tsx` → Use FormField/Input
- [ ] `src/components/forms/login/OTPVerificationForm.tsx` → Use FormField/Input

### 2.3 Delete Old Form Components

- [ ] Delete `src/components/forms/Input.tsx`
- [ ] Delete `src/components/forms/Select.tsx`
- [ ] Delete `src/components/forms/TextArea.tsx`
- [ ] Delete `src/components/forms/Checkbox.tsx` (after creating replacement)
- [ ] Delete `src/components/forms/RangeInput.tsx` (after creating replacement)

## Phase 3: StoryCreation Components (11 files)

### 3.1 Main Flow

- [ ] `StoryCreationFlow.tsx` → Replace ModalBase with Modal
- [ ] `StorySelectionStep.tsx` → Use Card and Button
- [ ] `AuthenticationStep.tsx` → Use Card and Button

### 3.2 CustomizeStory Components

- [ ] `CustomizeStoryStep.tsx` → Use Card components
- [ ] `ActionButtons.tsx` → Standardize Button usage
- [ ] `BookCoverImage.tsx` → Use Card
- [ ] `ChildProfileHeader.tsx` → Use Card
- [ ] `ImageSelector.tsx` → Use Button

### 3.3 CategoryFilter Components

- [ ] `CategoryFilterComponent.tsx` → Update Button usage
- [ ] `StoryCardComponent.tsx` → Use Card and Button
- [ ] `EmptyStateComponent.tsx` → Update Button usage

### 3.4 StoryPreview Components

- [ ] `StoryPreviewStep.tsx` → Use Card components

## Phase 4: Editor Components (15 files)

### 4.1 Book Components

- [ ] `BookPreview.tsx` → Use Modal and Button
- [ ] `PdfSender.tsx` → Use Button

### 4.2 Common Components

- [ ] `BookInfo.tsx` → Use Card and Button
- [ ] `BookCover.tsx` → Use Card
- [ ] `EditorError.tsx` → Use Card and Button
- [ ] `EditorNoOrder.tsx` → Use Card and Button
- [ ] `EditorFooter.tsx` → Use Button
- [ ] `GenerationStatus.tsx` → Create Alert component, use Card
- [ ] `OrderInfoBar.tsx` → Use design system styling
- [ ] `StoryEditorGuide.tsx` → Use Card

### 4.3 Edit Components

- [ ] `EditableStoryContent.tsx` → Use Card and Button
- [ ] `EditorCandidateImages.tsx` → Use Button

### 4.4 Preview Components

- [ ] `StoryContent.tsx` → Use Card and Button
- [ ] `StoryPreviewList.tsx` → Use Card

### 4.5 Utils

- [ ] `CompleteOrderButton.tsx` → Use Button
- [ ] `LockedContent.tsx` → Use Card and Button

## Phase 5: Feature Components

### 5.1 ChildProfile Components (5 files)

- [ ] `ImageCropper.tsx` → Use Button
- [ ] `PhotoUploadStep.tsx` → Use Button
- [ ] `Header.tsx` → Use Button
- [ ] `UploadZone.tsx` → Use Input
- [ ] `ProfileCard.tsx` → Use Card
- [ ] `ProfileSelector.tsx` → Update Modal usage

### 5.2 Other Features

- [ ] `PricingTier.tsx` → Use Card and Button
- [ ] `FAQ.tsx` → Use Button
- [ ] `FAQItem.tsx` → Use Button
- [ ] `Testimonials.tsx` → Use Button
- [ ] `TestimonialCard.tsx` → Use Card
- [ ] `TrustBadges.tsx` → Use Card
- [ ] `GlobalLoader.tsx` → Use Modal and Spinner
- [ ] `StorySelectionModal.tsx` → Already migrated ✅

## Phase 6: Layout Components

- [ ] `Header.tsx` → Update Button usage
- [ ] `MobileMenu.tsx` → Update Button and overlay

## Phase 7: Page Components

- [ ] `AboutUsPage.tsx` → Use Card components
- [ ] `ContactUsPage.tsx` → Use Card components
- [ ] `EditStoryPage.tsx` → Use Button
- [ ] `OrderCompletePage.tsx` → Use Card and Button

## Phase 8: Cleanup

- [ ] Delete `src/components/ui/modals/ModalBase.tsx`
- [ ] Delete old `src/components/ui/Button.tsx`
- [ ] Update all imports throughout the app
- [ ] Remove unused CSS files
- [ ] Clean up package.json dependencies

## Migration Statistics

- **Total Files to Migrate**: ~50 files
- **Already Completed**: 9 files (18%)
- **Remaining**: 41 files (82%)
- **Estimated Lines of Code to Update**: ~3000+
- **Estimated Custom Styling to Remove**: ~500+ lines

## Priority Order

1. Form components (enables other migrations)
2. StoryCreation flow (core feature)
3. Editor components (core feature)
4. Feature components
5. Layout and pages
6. Final cleanup

## Success Metrics

- [ ] All components use design system
- [ ] No duplicate styling code
- [ ] Consistent prop interfaces
- [ ] Full TypeScript coverage
- [ ] Accessibility compliance
- [ ] Dark mode support throughout
- [ ] Bundle size reduced by 20%+
