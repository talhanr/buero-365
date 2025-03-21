import React, { forwardRef, useEffect, useLayoutEffect, useRef } from "react";
import Quill, { Delta, Op } from "quill";

interface EditorProps {
  readOnly?: boolean;
  defaultValue: Delta | Op[];
  onTextChange?: (delta: any, oldDelta: any, source: string) => void;
  onSelectionChange?: (range: any, oldRange: any, source: string) => void;
}
function isMutableRefObject(
  ref: React.Ref<Quill | null>
): ref is React.MutableRefObject<Quill | null> {
  return (ref as React.MutableRefObject<Quill | null>).current !== undefined;
}

const Editor = forwardRef<Quill | null, EditorProps>(
  ({ readOnly, defaultValue, onTextChange, onSelectionChange }, ref) => {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const defaultValueRef = useRef<Delta | Op[]>(defaultValue);
    const onTextChangeRef = useRef(onTextChange);
    const onSelectionChangeRef = useRef(onSelectionChange);

    useLayoutEffect(() => {
      onTextChangeRef.current = onTextChange;
      onSelectionChangeRef.current = onSelectionChange;
    });

    useEffect(() => {
      if (isMutableRefObject(ref) && ref.current) {
        ref.current.enable(!readOnly);
      }
    }, [readOnly, ref]);

    useEffect(() => {
      const container = containerRef.current;
      const editorContainer = container?.appendChild(
        container.ownerDocument.createElement("div")
      );
      if (editorContainer) {
        const quill = new Quill(editorContainer, {
          theme: "snow",
        });

        if (isMutableRefObject(ref)) {
          ref.current = quill;
        }

        if (defaultValueRef.current) {
          quill.setContents(defaultValueRef.current);
        }

        quill.on(Quill.events.TEXT_CHANGE, (...args) => {
          onTextChangeRef.current?.(...args);
        });

        quill.on(Quill.events.SELECTION_CHANGE, (...args) => {
          onSelectionChangeRef.current?.(...args);
        });
      }
      return () => {
        if (isMutableRefObject(ref)) {
          ref.current = null;
        }
        if (container) container.innerHTML = "";
      };
    }, [ref]);

    return <div ref={containerRef}></div>;
  }
);

Editor.displayName = "Editor";

export default Editor;
