import { useState, useEffect, useRef, useMemo } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Alignment,
  Autoformat,
  BlockQuote,
  Bold,
  Emoji,
  Essentials,
  FontBackgroundColor,
  FontColor,
  FontSize,
  Heading,
  Indent,
  IndentBlock,
  Italic,
  Link,
  List,
  ListProperties,
  Mention,
  Paragraph,
  PasteFromOffice,
  Table,
  TableCaption,
  TableCellProperties,
  TableColumnResize,
  TableLayout,
  TableProperties,
  TableToolbar,
  TextTransformation,
  TodoList,
  Underline,
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";
import { CKEditorBoxProps } from "@/types";

const LICENSE_KEY = "GPL";

export default function CustomeCKEditorFree({
  id,
  field,
  trigger,
  data,
  isTaskEditor,
  allowEmojis,
}: CKEditorBoxProps) {
  const editorContainerRef = useRef(null);
  const editorRef = useRef(null);
  const editorWordCountRef = useRef(null);
  const [isLayoutReady, setIsLayoutReady] = useState(false);
  const [isEditorReady, setIsEditorReady] = useState(false);

  useEffect(() => {
    setIsLayoutReady(true);

    return () => setIsLayoutReady(false);
  }, []);

  const {
    editorConfig,
  }: { editorConfig?: (typeof ClassicEditor)["defaultConfig"] } =
    useMemo(() => {
      if (!isLayoutReady) {
        return {};
      }

      return {
        editorConfig: {
          toolbar: {
            items: [
              "undo",
              "redo",
              "heading",
              // '|',
              "fontSize",
              // '|',
              "bold",
              "italic",
              "fontColor",
              "backgroundColor",
              // '|',
              (allowEmojis && "emoji") || "|",
              "bulletedList",
              "numberedList",
              // "table",
              // "insertTable",
              // "link",
              // "blockQuote",
            ],
            shouldNotGroupWhenFull: false,
          },
          plugins: [
            Essentials,
            Mention,
            Bold,
            Paragraph,
            Autoformat,
            Alignment,
            Emoji,
            FontSize,
            Indent,
            IndentBlock,
            Link,
            List,
            ListProperties,
            PasteFromOffice,
            TextTransformation,
            TodoList,
            FontColor,
            FontBackgroundColor,
            // Undo,
            Heading,
            Table,
            TableCellProperties,
            TableProperties,
            TableLayout,
            TableToolbar,
            TableCaption,
            TableColumnResize,
            BlockQuote,
            Italic,
            Underline,
          ],
          fontFamily: {
            supportAllValues: true,
          },
          fontSize: {
            options: [7, 8, 10, 12, 14, 16, 18, 20, 22],
            supportAllValues: true,
          },
          heading: {
            options: [
              {
                model: "paragraph",
                title: "Paragraph",
                class: "ck-heading_paragraph",
              },
              {
                model: "heading1",
                view: "h1",
                title: "Heading 1",
                class: "ck-heading_heading1",
              },
              {
                model: "heading2",
                view: "h2",
                title: "Heading 2",
                class: "ck-heading_heading2",
              },
              {
                model: "heading3",
                view: "h3",
                title: "Heading 3",
                class: "ck-heading_heading3",
              },
              {
                model: "heading4",
                view: "h4",
                title: "Heading 4",
                class: "ck-heading_heading4",
              },
              {
                model: "heading5",
                view: "h5",
                title: "Heading 5",
                class: "ck-heading_heading5",
              },
              {
                model: "heading6",
                view: "h6",
                title: "Heading 6",
                class: "ck-heading_heading6",
              },
            ],
          },
          link: {
            addTargetToExternalLinks: true,
            defaultProtocol: "https://",
            decorators: {
              toggleDownloadable: {
                mode: "manual",
                label: "Downloadable",
                attributes: {
                  download: "file",
                },
              },
            },
          },
          list: {
            properties: {
              styles: true,
              startIndex: true,
              reversed: true,
            },
          },
          initialData: field.value || data || "",
          // htmlSupport: {
          //   allow: [
          //     {
          //       name: /^.*$/,
          //       styles: true,
          //       attributes: true,
          //       classes: true,
          //     },
          //   ],
          // },
          // image: {
          //   toolbar: [
          //     "toggleImageCaption",
          //     "imageTextAlternative",
          //     "|",
          //     "imageStyle:inline",
          //     "imageStyle:wrapText",
          //     "imageStyle:breakText",
          //     "|",
          //     "resizeImage",
          //   ],
          // },
          licenseKey: LICENSE_KEY,
          mention: {
            feeds: [
              {
                marker: "@",
                feed: [
                  /* See: https://ckeditor.com/docs/ckeditor5/latest/features/mentions.html */
                ],
              },
            ],
          },
        },
      };
    }, [isLayoutReady]);

  return (
    <div className="main-container-editor">
      {!isEditorReady && (
        <div className="flex items-center justify-center h-40 bg-gray-100 rounded-md">
          <span className="animate-spin border-4 border-gray-300 border-t-blue-500 rounded-full w-10 h-10"></span>
          <p className="ml-2 text-gray-600">{translate("loading_editor")}</p>
        </div>
      )}
      {editorConfig && (
        <div ref={editorContainerRef}>
          <div className="h-full">
            <div ref={editorRef}>
              {editorConfig && (
                <CKEditor
                  data={field.value || data || ""}
                  onChange={(event, editor) => {
                    field.onChange(editor.getData());
                  }}
                  onReady={(editor) => {
                    setIsEditorReady(true);

                    if (!editor) {
                      console.error("laoding instance");
                      return;
                    }
                    field.onChange(field.value);

                    const ckContent = editor.ui.getEditableElement();

                    if (isTaskEditor && ckContent) {
                      // Apply the custom class initially
                      ckContent.classList.add("custom-task-content");

                      // Ensure the class persists with a MutationObserver
                      const observer = new MutationObserver(() => {
                        if (
                          !ckContent.classList.contains("custom-task-content")
                        ) {
                          ckContent.classList.add("custom-task-content");
                        }
                      });

                      observer.observe(ckContent, {
                        attributes: true, // Watch for attribute changes
                        attributeFilter: ["class"], // Specifically monitor the "class" attribute
                      });

                      // Reapply class on specific CKEditor events
                      editor.model.document.on("change:data", () => {
                        ckContent.classList.add("custom-task-content");
                      });

                      editor.editing.view.document.on("blur", () => {
                        ckContent.classList.add("custom-task-content");
                      });

                      editor.editing.view.document.on("focus", () => {
                        ckContent.classList.add("custom-task-content");
                      });

                      // Cleanup the observer when the editor is destroyed
                      editor.on("destroy", () => {
                        observer.disconnect();
                      });
                    }
                  }}
                  onError={(error, errorDetails) => {
                    trigger?.(field.name);
                  }}
                  editor={ClassicEditor}
                  config={editorConfig}
                />
              )}
            </div>
          </div>
          <div
            className="editor_container__word-count"
            ref={editorWordCountRef}
          ></div>
        </div>
      )}
    </div>
  );
}
