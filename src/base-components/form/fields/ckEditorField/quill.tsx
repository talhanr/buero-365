import React, { useRef, useState } from "react";
import Editor from "./quill-editor-field-renderer";
import Quill from "quill";
import { Controller } from "react-hook-form";
import { CKEditorProps } from "@/types";

const Delta = Quill.import("delta");

export const QuillEditor = ({ name, control }: CKEditorProps) => {
  const [range, setRange] = useState();
  const [lastChange, setLastChange] = useState();
  const [readOnly, setReadOnly] = useState(false);

  const quillRef = useRef<Quill | null>(null);
  const delta = new Delta()
    .insert("Hello")
    .insert("\n", { header: 1 })
    .insert("Some ")
    .insert("initial", { bold: true })
    .insert(" ")
    .insert("content", { underline: true })
    .insert("\n");

  const htmlContent = quillRef.current?.root.innerHTML || "";

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={delta}
      render={({ field, fieldState: { error } }) => {
        return (
          <Editor
            ref={quillRef}
            readOnly={readOnly}
            defaultValue={field.value}
            onSelectionChange={setRange}
            onTextChange={setLastChange}
          />
        );
      }}
    />
  );
};
