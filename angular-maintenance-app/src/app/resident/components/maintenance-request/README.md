# Maintenance Request Component

## Overview

A comprehensive Angular component for submitting maintenance requests with Material Design form components and full validation.

## Features

- ✅ **Category Dropdown** - Select from predefined maintenance categories
- ✅ **Description Textarea** - Detailed description with character counter (10-1000 characters)
- ✅ **Media URL Input** - Optional URL field with URL validation
- ✅ **Form Validation** - Comprehensive client-side validation
- ✅ **Material Design** - Beautiful Material UI components
- ✅ **Error Handling** - User-friendly error messages
- ✅ **Loading States** - Visual feedback during submission
- ✅ **Success Feedback** - Snackbar notifications

## Form Fields

### Category (Required)
- Dropdown select with predefined categories:
  - Plumbing
  - Electrical
  - HVAC
  - Carpentry
  - Painting
  - Appliances
  - Flooring
  - Roofing
  - Landscaping
  - Other

### Description (Required)
- Textarea with:
  - Minimum length: 10 characters
  - Maximum length: 1000 characters
  - Character counter display
  - Required validation

### Media URL (Optional)
- URL input field with:
  - URL format validation
  - Optional field (can be empty)
  - Placeholder text

## Validation Rules

1. **Category**: Required field
2. **Description**: 
   - Required
   - Minimum 10 characters
   - Maximum 1000 characters
3. **Media URL**: 
   - Optional
   - Must be valid URL format if provided

## API Integration

Calls `POST /requests/create` endpoint with:
```typescript
{
  resident_id: number,
  category: string,
  description: string,
  media: string | null
}
```

## Usage

The component automatically:
1. Gets the current user's ID from AuthService
2. Validates all form fields
3. Submits to backend API
4. Shows success/error messages
5. Redirects to request history on success

## Error Handling

- Network errors
- Validation errors
- Authentication errors
- Backend error responses

All errors are displayed via Material Snackbar with appropriate styling.

## Styling

- Responsive design
- Material Design theme
- Mobile-friendly layout
- Accessible form controls

