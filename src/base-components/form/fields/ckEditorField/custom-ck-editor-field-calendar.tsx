import { useState, useEffect, useRef, useMemo } from "react";
import { CKEditor, useCKEditorCloud } from "@ckeditor/ckeditor5-react";
import { CKEditorBoxProps } from "@/types";
// import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
// import {
//   ClassicEditor,
//   Alignment,
//   Autoformat,
//   AutoImage,
//   Autosave,
//   BlockQuote,
//   Bold,
//   Bookmark,
//   CloudServices,
//   Code,
//   CodeBlock,
//   Emoji,
//   Essentials,
//   FindAndReplace,
//   FontBackgroundColor,
//   FontColor,
//   FontFamily,
//   FontSize,
//   Fullscreen,
//   GeneralHtmlSupport,
//   Heading,
//   Highlight,
//   HorizontalLine,
//   HtmlComment,
//   HtmlEmbed,
//   ImageBlock,
//   ImageCaption,
//   ImageInline,
//   ImageInsertViaUrl,
//   ImageResize,
//   ImageStyle,
//   ImageTextAlternative,
//   ImageToolbar,
//   ImageUpload,
//   Indent,
//   IndentBlock,
//   Italic,
//   Link,
//   LinkImage,
//   List,
//   ListProperties,
//   Markdown,
//   MediaEmbed,
//   Mention,
//   PageBreak,
//   Paragraph,
//   PasteFromMarkdownExperimental,
//   PasteFromOffice,
//   PlainTableOutput,
//   RemoveFormat,
//   ShowBlocks,
//   SourceEditing,
//   SpecialCharacters,
//   SpecialCharactersArrows,
//   SpecialCharactersCurrency,
//   SpecialCharactersEssentials,
//   SpecialCharactersLatin,
//   SpecialCharactersMathematical,
//   SpecialCharactersText,
//   Strikethrough,
//   Style,
//   Subscript,
//   Superscript,
//   Table,
//   TableCaption,
//   TableCellProperties,
//   TableColumnResize,
//   TableLayout,
//   TableProperties,
//   TableToolbar,
//   TextPartLanguage,
//   TextTransformation,
//   Title,
//   TodoList,
//   Underline,
//   WordCount,
// } from "ckeditor5";

const LICENSE_KEY =
  "eyJhbGciOiJFUzI1NiJ9.eyJleHAiOjE3NzI5Mjc5OTksImp0aSI6IjQ2M2EyNjc3LTE2OWYtNGNhMS05ZDViLWNhOTk4YzBjMmQyYyIsInVzYWdlRW5kcG9pbnQiOiJodHRwczovL3Byb3h5LWV2ZW50LmNrZWRpdG9yLmNvbSIsImRpc3RyaWJ1dGlvbkNoYW5uZWwiOlsiY2xvdWQiLCJkcnVwYWwiXSwiZmVhdHVyZXMiOlsiRFJVUCJdLCJ2YyI6ImU3ZDcyODJjIn0.SifYrtIKIvw-jJe5E_rLXDO7MU78BJLBqPNHkPmadnaOy4b7N49RkFnX_q8YEBx7gPSpONeDm8t2DTnivrg6Pg";

const CLOUD_SERVICES_TOKEN_URL =
  "https://05t55_322dpc.cke-cs.com/token/dev/705625d301de375eea987e590ec04ce70bfaa027a0ebd9d65fac64b6aa2c?limit=100";

export default function CustomeCKEditorCalendar({
  id,
  field,
  trigger,
  data,
  isTaskEditor,
  allowEmojis,
}: CKEditorBoxProps) {
  const editorContainerRef = useRef(null);
  const editorRef = useRef(null);
  const [isLayoutReady, setIsLayoutReady] = useState(false);
  useEffect(() => {
    setIsLayoutReady(true);

    return () => setIsLayoutReady(false);
  }, []);

  const cloud = useCKEditorCloud({
    version: "45.0.0",
  });

  if (cloud.status === "loading") {
    return (
      <div className="flex items-center justify-center h-72 bg-gray-100 rounded-md">
        <span className="animate-spin border-4 border-gray-300 border-t-blue-500 rounded-full w-10 h-10"></span>
        <p className="ml-2 text-gray-600">{translate("loading_editor")}</p>
      </div>
    );
  }

  if (cloud.status === "error") {
    console.error(cloud.error);
    return (
      <div className="w-full h-full flex items-center justify-center">
        Error loading editor
      </div>
    );
  }

  const {
    ClassicEditor,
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
    Undo,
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
  } = cloud.CKEditor;

  return (
    <div className="main-container-editor">
      <div className="" ref={editorContainerRef}>
        <div className="h-full">
          <div ref={editorRef}>
            {
              <CKEditor
                editor={ClassicEditor}
                config={{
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
                      "bulletedList",
                      "numberedList",
                      // "table",
                      // "insertTable",
                      // "link",
                      (allowEmojis && "emoji") || "|",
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
                  // table: {
                  //   contentToolbar: [
                  //     "tableColumn",
                  //     "tableRow",
                  //     "mergeTableCells",
                  //     "tableProperties",
                  //     "tableCellProperties",
                  //   ],
                  // },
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
                  licenseKey: LICENSE_KEY,
                  initialData: field.value || data || "",
                }}
                data={field.value || data || ""}
                onChange={(event, editor) => {
                  field.onChange(editor.getData());
                }}
                onReady={(editor) => {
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
              />
            }
          </div>
        </div>
      </div>
    </div>
  );
}
