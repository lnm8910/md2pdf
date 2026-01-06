# MD to PDF Converter - Implementation Plan

## Project Overview

A web-based UI application that allows users to:
1. Upload Markdown (.md) files
2. View rendered Markdown with live preview
3. Edit the Markdown content in a rich editor
4. Export the final document as a PDF

---

## Technology Stack

### Frontend Framework
- **React 18** with **TypeScript** - Modern, type-safe UI development
- **Vite** - Fast build tool and development server

### Core Libraries

| Library | Purpose | Why This Choice |
|---------|---------|-----------------|
| `@uiw/react-md-editor` | Markdown editor with live preview | Split-pane editor/preview, syntax highlighting, toolbar |
| `html2pdf.js` | PDF generation | Client-side PDF export, preserves styling |
| `react-dropzone` | File upload | Drag-and-drop support, file validation |
| `tailwindcss` | Styling | Rapid UI development, responsive design |

### Alternative Considerations
- **PDF Generation**: `jsPDF` + `html2canvas` (more control but complex), `@react-pdf/renderer` (React-native PDF but requires rewriting content)
- **Editor**: `Monaco Editor` (powerful but heavy), `CodeMirror` (flexible but more setup)

---

## Application Architecture

```
src/
├── components/
│   ├── FileUploader/
│   │   ├── FileUploader.tsx       # Drag-drop upload component
│   │   └── index.ts
│   ├── MarkdownEditor/
│   │   ├── MarkdownEditor.tsx     # Main editor component
│   │   ├── EditorToolbar.tsx      # Custom toolbar actions
│   │   └── index.ts
│   ├── Preview/
│   │   ├── MarkdownPreview.tsx    # Rendered markdown view
│   │   └── index.ts
│   ├── ExportButton/
│   │   ├── ExportButton.tsx       # PDF export trigger
│   │   └── index.ts
│   └── Layout/
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── index.ts
├── hooks/
│   ├── useMarkdownFile.ts         # File upload/read logic
│   ├── usePdfExport.ts            # PDF generation logic
│   └── useLocalStorage.ts         # Persist drafts (optional)
├── services/
│   ├── pdfService.ts              # PDF generation service
│   └── fileService.ts             # File read/parse utilities
├── types/
│   └── index.ts                   # TypeScript interfaces
├── styles/
│   ├── globals.css                # Global styles
│   └── pdf-styles.css             # PDF-specific styling
├── App.tsx                        # Main application component
└── main.tsx                       # Entry point
```

---

## Feature Specifications

### 1. File Upload

**Functionality:**
- Drag-and-drop zone for `.md` files
- Click-to-browse file picker
- File validation (only `.md` files, max size 10MB)
- Error handling for invalid files

**UI Elements:**
- Dashed border dropzone with icon
- Visual feedback on drag-over
- File name display after upload
- "Clear" button to reset

**Implementation Details:**
```typescript
interface FileUploadState {
  file: File | null;
  content: string;
  fileName: string;
  error: string | null;
  isLoading: boolean;
}
```

### 2. Markdown Editor

**Functionality:**
- Split-pane view: Editor (left) | Preview (right)
- Syntax highlighting for markdown
- Toolbar with common formatting options:
  - Bold, Italic, Strikethrough
  - Headers (H1-H6)
  - Lists (ordered, unordered, checklist)
  - Code blocks
  - Links, Images
  - Tables
  - Quotes
- Real-time preview updates
- Line numbers
- Word/character count

**UI Elements:**
- Resizable split panes
- Toggle between: Edit Only | Split | Preview Only
- Full-screen mode
- Dark/Light theme toggle

### 3. Preview Panel

**Functionality:**
- GitHub-flavored Markdown (GFM) rendering
- Syntax highlighting for code blocks
- Proper rendering of:
  - Tables
  - Task lists
  - Emoji
  - LaTeX/Math (optional)
- Scroll sync with editor

**Styling:**
- Clean, readable typography
- Consistent with PDF output
- Responsive images

### 4. PDF Export

**Functionality:**
- Generate PDF from rendered markdown
- Preserve formatting and styling
- Support for:
  - Headers/footers (optional)
  - Page numbers
  - Custom margins
  - Paper size selection (A4, Letter, etc.)
- Download with original filename + `.pdf`

**Export Options Dialog:**
```typescript
interface PdfOptions {
  paperSize: 'a4' | 'letter' | 'legal';
  orientation: 'portrait' | 'landscape';
  margins: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
  includePageNumbers: boolean;
  fontSize: 'small' | 'medium' | 'large';
}
```

---

## User Interface Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│  [Logo] MD to PDF Converter              [Theme] [Export PDF]  │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │                                                           │  │
│  │     📄 Drag and drop your .md file here                  │  │
│  │           or click to browse                              │  │
│  │                                                           │  │
│  └───────────────────────────────────────────────────────────┘  │
│                                                                 │
│  [After file upload - Editor appears]                          │
│                                                                 │
│  ┌──────────────────────┬────────────────────────────────────┐  │
│  │ Toolbar: B I S H1... │              [Edit|Split|Preview]  │  │
│  ├──────────────────────┴────────────────────────────────────┤  │
│  │                      │                                    │  │
│  │   # Heading          │   Heading                          │  │
│  │                      │   ═══════                          │  │
│  │   Some **bold** text │   Some bold text                   │  │
│  │                      │                                    │  │
│  │   - List item 1      │   • List item 1                    │  │
│  │   - List item 2      │   • List item 2                    │  │
│  │                      │                                    │  │
│  │   EDITOR             │   PREVIEW                          │  │
│  │                      │                                    │  │
│  └──────────────────────┴────────────────────────────────────┘  │
│                                                                 │
│  Words: 150 | Characters: 892            [Clear] [Export PDF]  │
└─────────────────────────────────────────────────────────────────┘
```

---

## Implementation Phases

### Phase 1: Project Setup & Basic Structure
- [ ] Initialize Vite + React + TypeScript project
- [ ] Configure Tailwind CSS
- [ ] Set up project folder structure
- [ ] Create basic layout components (Header, Footer)
- [ ] Configure ESLint and Prettier

### Phase 2: File Upload Component
- [ ] Install and configure react-dropzone
- [ ] Create FileUploader component
- [ ] Implement file validation (.md only)
- [ ] Add FileReader logic to extract content
- [ ] Add error handling and loading states
- [ ] Style the dropzone with drag feedback

### Phase 3: Markdown Editor Integration
- [ ] Install @uiw/react-md-editor
- [ ] Create MarkdownEditor wrapper component
- [ ] Configure editor options (toolbar, preview)
- [ ] Add view mode toggles (edit/split/preview)
- [ ] Implement custom toolbar buttons if needed
- [ ] Add word/character count

### Phase 4: Preview Styling
- [ ] Create custom CSS for markdown preview
- [ ] Add syntax highlighting for code blocks (highlight.js)
- [ ] Style tables, blockquotes, lists
- [ ] Ensure preview matches PDF output
- [ ] Add dark mode support

### Phase 5: PDF Export
- [ ] Install html2pdf.js
- [ ] Create PDF export service
- [ ] Build export options modal/dialog
- [ ] Implement PDF generation from preview
- [ ] Add progress indicator during export
- [ ] Handle large documents gracefully

### Phase 6: Polish & Enhancements
- [ ] Add keyboard shortcuts
- [ ] Implement auto-save to localStorage
- [ ] Add "New document" functionality
- [ ] Responsive design for mobile/tablet
- [ ] Add loading skeletons
- [ ] Error boundary for graceful failures
- [ ] Add toast notifications

### Phase 7: Testing & Documentation
- [ ] Unit tests for utilities
- [ ] Integration tests for components
- [ ] E2E tests for critical flows
- [ ] Write README with usage instructions
- [ ] Add inline code documentation

---

## State Management

Using React Context for simplicity (Redux/Zustand not needed for this scale):

```typescript
interface AppState {
  // File state
  originalFileName: string;
  markdownContent: string;
  hasUnsavedChanges: boolean;

  // Editor state
  viewMode: 'edit' | 'split' | 'preview';
  theme: 'light' | 'dark';

  // Export state
  isExporting: boolean;
  exportProgress: number;
}

interface AppContextType extends AppState {
  setMarkdownContent: (content: string) => void;
  loadFile: (file: File) => Promise<void>;
  exportToPdf: (options: PdfOptions) => Promise<void>;
  clearDocument: () => void;
  toggleTheme: () => void;
  setViewMode: (mode: 'edit' | 'split' | 'preview') => void;
}
```

---

## API/Service Layer

### fileService.ts
```typescript
export const fileService = {
  readMarkdownFile: (file: File): Promise<string>,
  validateFile: (file: File): ValidationResult,
  getFileExtension: (filename: string): string,
};
```

### pdfService.ts
```typescript
export const pdfService = {
  generatePdf: (element: HTMLElement, options: PdfOptions): Promise<Blob>,
  downloadPdf: (blob: Blob, filename: string): void,
};
```

---

## Error Handling Strategy

| Error Type | Handling |
|------------|----------|
| Invalid file type | Show inline error, reset dropzone |
| File too large | Show size limit message |
| File read error | Toast notification with retry option |
| PDF generation fail | Error modal with details, offer retry |
| Network error | N/A (fully client-side) |

---

## Performance Considerations

1. **Debounced Preview Updates**: 300ms debounce on editor changes to prevent excessive re-renders
2. **Lazy Loading**: Load PDF library only when export is triggered
3. **Virtualization**: Consider virtualizing editor for very large files
4. **Web Workers**: Option to generate PDF in a worker thread for large documents

---

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

---

## Future Enhancements (Out of Scope)

- Cloud storage integration (Google Drive, Dropbox)
- Multiple file tabs
- Collaborative editing
- Template library
- Custom CSS injection
- Batch PDF export
- Print preview mode

---

## Dependencies (package.json)

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@uiw/react-md-editor": "^3.25.0",
    "react-dropzone": "^14.2.3",
    "html2pdf.js": "^0.10.1",
    "clsx": "^2.0.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "@vitejs/plugin-react": "^4.0.0",
    "typescript": "^5.0.0",
    "vite": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0",
    "eslint": "^8.50.0",
    "@typescript-eslint/eslint-plugin": "^6.0.0",
    "prettier": "^3.0.0"
  }
}
```

---

## Acceptance Criteria

1. **Upload**: User can drag-drop or click-to-upload a `.md` file
2. **Display**: Uploaded file content appears in the editor with preview
3. **Edit**: User can modify markdown with real-time preview updates
4. **Export**: User can export the document as PDF with proper formatting
5. **Styling**: PDF maintains consistent styling with preview
6. **Responsive**: App works on desktop and tablet screens
7. **Performance**: No lag on files up to 50KB
8. **Error Handling**: Clear feedback for all error states

---

## Getting Started (After Implementation)

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

*Plan created: December 14, 2025*
*Status: Ready for Implementation*
