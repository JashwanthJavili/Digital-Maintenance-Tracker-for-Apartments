# Installation Instructions

## Fix TypeScript Errors

The TypeScript errors you're seeing are typically resolved by:

### 1. Install Dependencies

If `node_modules` doesn't exist or is incomplete, run:

```bash
cd angular-maintenance-app
npm install
```

### 2. Restart TypeScript Server

In VS Code/Cursor:
- Press `Ctrl+Shift+P` (or `Cmd+Shift+P` on Mac)
- Type "TypeScript: Restart TS Server"
- Press Enter

### 3. Verify Installation

Check if dependencies are installed:

```bash
npm list @angular/core
```

### 4. Clean and Reinstall (if needed)

If errors persist:

```bash
# Remove node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall dependencies
npm install
```

### 5. Build the Project

Try building to verify everything works:

```bash
npm run build
```

## Common Issues

### Missing Type Definitions

If you see errors about missing type definitions, install them:

```bash
npm install --save-dev @types/node
```

### TypeScript Version Mismatch

Ensure TypeScript version matches Angular requirements:

```bash
npm install --save-dev typescript@~5.2.2
```

## Note

The errors you're seeing are IDE/TypeScript language server issues. The code itself is correct. After:
1. Installing dependencies (`npm install`)
2. Restarting the TypeScript server
3. Waiting for the IDE to index files

The errors should disappear.

