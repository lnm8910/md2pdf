# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start Vite dev server with HMR
npm run build    # TypeScript compile + Vite production build
npm run lint     # Run ESLint on all TS/TSX files
npm run preview  # Preview production build locally
```

## Architecture Overview

This is a React + TypeScript + Vite application for converting Markdown files to PDF. It's fully client-side with no backend.

### Core Flow
1. User uploads `.md` file via drag-drop or file picker (`FileUploader`)
2. Content loads into split-pane editor with live preview (`MarkdownEditor` using `@uiw/react-md-editor`)
3. User can edit markdown with real-time preview updates
4. Export dialog allows PDF generation with configurable options (`ExportDialog`)
5. PDF generated client-side using `html2pdf.js` from the rendered preview

### Key Directories
- `src/components/` - React UI components
- `src/hooks/` - Custom React hooks for state management
- `src/services/` - Business logic (file handling, PDF generation)
- `src/types/` - TypeScript interfaces

### State Management
Uses React hooks and local component state (no Redux/Context). Two main custom hooks:
- `useMarkdownFile` - File upload, validation, content management
- `usePdfExport` - PDF generation state and execution

### Key Types (src/types/index.ts)
- `PdfOptions` - Paper size, orientation, margins, font size
- `FileUploadState` - File, content, fileName, error, loading state
- `ViewMode` - 'edit' | 'split' | 'preview'

### PDF Export
The preview element (`.wmde-markdown` class from react-md-editor) is cloned, styled, and converted to PDF via `html2pdf.js`. Supports A4/Letter/Legal sizes in portrait/landscape.

## Technology Stack
- React 19 + TypeScript + Vite
- Tailwind CSS 4 via `@tailwindcss/vite` plugin
- `@uiw/react-md-editor` for markdown editing with preview
- `react-dropzone` for file uploads
- `html2pdf.js` for client-side PDF generation

## File Constraints
- Only `.md` and `.markdown` files accepted
- Maximum file size: 10MB
