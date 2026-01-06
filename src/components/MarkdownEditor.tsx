import { forwardRef } from 'react';
import MDEditor from '@uiw/react-md-editor';
import type { ViewMode } from '../types';

interface MarkdownEditorProps {
  content: string;
  onChange: (content: string) => void;
  viewMode: ViewMode;
}

const viewModeMap: Record<ViewMode, 'live' | 'edit' | 'preview'> = {
  edit: 'edit',
  split: 'live',
  preview: 'preview',
};

export const MarkdownEditor = forwardRef<HTMLDivElement, MarkdownEditorProps>(
  function MarkdownEditor({ content, onChange, viewMode }, ref) {
    return (
      <div className="flex-1 flex flex-col h-full" data-color-mode="light">
        <MDEditor
          value={content}
          onChange={(val) => onChange(val || '')}
          preview={viewModeMap[viewMode]}
          height="calc(95vh - 80px)"
          visibleDragbar={false}
          textareaProps={{
            placeholder: 'Start typing your markdown here...',
          }}
        />
        <div
          ref={ref}
          className="hidden"
          style={{ position: 'absolute', left: '-9999px' }}
        >
          <MDEditor.Markdown source={content} />
        </div>
      </div>
    );
  }
);
