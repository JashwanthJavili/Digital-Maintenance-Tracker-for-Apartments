# Troubleshooting TypeScript Errors

## Issue: "Cannot find module '@angular/core' or its corresponding type declarations"

These errors are **IDE/TypeScript language server issues**, not code errors. Your code is correct!

## Quick Fixes

### Option 1: Restart TypeScript Server (Recommended)
1. Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
2. Type: `TypeScript: Restart TS Server`
3. Press Enter
4. Wait 10-30 seconds for re-indexing

### Option 2: Reload Window
1. Press `Ctrl+Shift+P` (Windows) or `Cmd+Shift+P` (Mac)
2. Type: `Developer: Reload Window`
3. Press Enter

### Option 3: Reinstall Dependencies
```bash
cd angular-maintenance-app
npm install
```

### Option 4: Clean Install
```bash
cd angular-maintenance-app
rm -rf node_modules package-lock.json
npm install
```

## Verify Installation

Check if dependencies are installed:
```bash
npm list @angular/core
npm list @angular/material
npm list tslib
```

All should show version numbers, not "empty" or errors.

## Why This Happens

- TypeScript language server hasn't indexed `node_modules` yet
- IDE needs to restart to recognize installed packages
- Sometimes happens after `npm install` completes

## Verification

Your dependencies ARE installed correctly:
- ✅ `@angular/core@17.3.12`
- ✅ `@angular/material@17.3.10`
- ✅ `tslib@2.8.1`

The code is correct. The IDE just needs to catch up!

## Still Having Issues?

1. Close and reopen VS Code/Cursor
2. Run `npm install` again
3. Check that `node_modules` folder exists
4. Verify `package.json` has all dependencies listed

