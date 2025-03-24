import { useState, useEffect, useRef, useMemo } from "react";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import {
  ClassicEditor,
  Autoformat,
  AutoImage,
  Autosave,
  BlockQuote,
  Bold,
  CKBox,
  CKBoxImageEdit,
  CloudServices,
  Emoji,
  Essentials,
  FontSize,
  Heading,
  ImageBlock,
  ImageCaption,
  ImageInline,
  ImageInsert,
  ImageInsertViaUrl,
  ImageResize,
  ImageStyle,
  ImageTextAlternative,
  ImageToolbar,
  ImageUpload,
  Indent,
  IndentBlock,
  Italic,
  Link,
  LinkImage,
  List,
  ListProperties,
  MediaEmbed,
  Mention,
  Paragraph,
  PasteFromOffice,
  PictureEditing,
  Table,
  TableCaption,
  TableCellProperties,
  TableColumnResize,
  TableProperties,
  TableToolbar,
  TextTransformation,
  TodoList,
  Underline,
  FontColor,
  FontBackgroundColor,
} from "ckeditor5";

import "ckeditor5/ckeditor5.css";

// import './editor.css';
import { CKEditorBoxProps } from "@/types";

const LICENSE_KEY =
  "eyJhbGciOiJFUzI1NiJ9.eyJleHAiOjE3NDI2MDE1OTksImp0aSI6IjRmZDc5MTIzLWRjYTItNDMwNi1iZWNmLTJlMDdjN2ExNzg3MiIsInVzYWdlRW5kcG9pbnQiOiJodHRwczovL3Byb3h5LWV2ZW50LmNrZWRpdG9yLmNvbSIsImRpc3RyaWJ1dGlvbkNoYW5uZWwiOlsiY2xvdWQiLCJkcnVwYWwiLCJzaCJdLCJ3aGl0ZUxhYmVsIjp0cnVlLCJsaWNlbnNlVHlwZSI6InRyaWFsIiwiZmVhdHVyZXMiOlsiKiJdLCJ2YyI6ImQwOTE4MjNiIn0.fWS2eI0d985uFgEr-j4y3Md7hldi1FrYX6XkuPxeooOpV5hl6z33codHVhZHs0Gu2utEwlDg03Pvs_NGKKT8zQ";

const CLOUD_SERVICES_TOKEN_URL =
  "https://05t55_322dpc.cke-cs.com/token/dev/705625d301de375eea987e590ec04ce70bfaa027a0ebd9d65fac64b6aa2c?limit=10";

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
  const { editorConfig } = useMemo(() => {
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
            // 'underline',
            "fontColor",
            "backgroundColor", // ✅ Add Background Color Option
            // '|',
            "link",
            (allowEmojis && "emoji") || "|",
            // 'insertImage',
            // 'ckbox',
            // 'mediaEmbed',
            // 'insertTable',
            "blockQuote",
            // '|',
            "bulletedList",
            "numberedList",
            // 'todoList',
            // 'outdent',
            // 'indent',
            "table",
            "insertTable",
            // "mergeTableCells",
            // "tableColumn",
            // "tableRow",
            // "tableProperties",
            // "tableCellProperties",
          ],
          shouldNotGroupWhenFull: true,
        },
        plugins: [
          Autoformat,
          AutoImage,
          Autosave,
          BlockQuote,
          Bold,
          CKBox,
          CKBoxImageEdit,
          CloudServices,
          Emoji,
          Essentials,
          FontSize,
          FontColor,
          Heading,
          ImageBlock,
          ImageCaption,
          ImageInline,
          ImageInsert,
          ImageInsertViaUrl,
          ImageResize,
          ImageStyle,
          ImageTextAlternative,
          ImageToolbar,
          ImageUpload,
          Indent,
          IndentBlock,
          Italic,
          Link,
          LinkImage,
          List,
          ListProperties,
          MediaEmbed,
          Mention,
          Paragraph,
          PasteFromOffice,
          PictureEditing,
          Table,
          TableCaption,
          TableCellProperties,
          TableColumnResize,
          TableProperties,
          TableToolbar,
          TextTransformation,
          TodoList,
          Underline,
          FontBackgroundColor,
        ],
        cloudServices: {
          tokenUrl: CLOUD_SERVICES_TOKEN_URL,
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
        image: {
          toolbar: [
            "toggleImageCaption",
            "imageTextAlternative",
            "|",
            "imageStyle:inline",
            "imageStyle:wrapText",
            "imageStyle:breakText",
            "|",
            "resizeImage",
            "|",
            "ckboxImageEdit",
          ],
        },
        initialData: field.value || data || "",
        // licenseKey: LICENSE_KEY,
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
        placeholder: translate("common.editor_placeholder"),

        table: {
          contentToolbar: [
            "tableColumn",
            "tableRow",
            "mergeTableCells",
            "tableProperties",
            "tableCellProperties",
          ],
        },
        // extraAllowedContent: "div(*) p(*) span(*)",
        // allowedContent: true,
      },
    };
  }, [isLayoutReady]);

  // useEffect(() => {
  // 	if (editorConfig) {
  // 		configUpdateAlert(editorConfig);
  // 	}
  // }, [editorConfig]);

  return (
    <div className="main-container-editor">
      <div className="" ref={editorContainerRef}>
        <div className="h-full">
          <div ref={editorRef}>
            {editorConfig && (
              <CKEditor
                editor={ClassicEditor}
                config={editorConfig as any}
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * This function exists to remind you to update the config needed for premium features.
 * The function can be safely removed. Make sure to also remove call to this function when doing so.
 */
// function configUpdateAlert(config: any) {
// 	//@ts-expect-error
// 	if (configUpdateAlert.configUpdateAlertShown) {
// 		return;
// 	}

// 	const isModifiedByUser = (currentValue: any, forbiddenValue: any) => {
// 		if (currentValue === forbiddenValue) {
// 			return false;
// 		}

// 		if (currentValue === undefined) {
// 			return false;
// 		}

// 		return true;
// 	};

// 	const valuesToUpdate = [];

// 	//@ts-expect-error
// 	configUpdateAlert.configUpdateAlertShown = true;

// 	if (!isModifiedByUser(config.cloudServices?.tokenUrl, '<YOUR_CLOUD_SERVICES_TOKEN_URL>')) {
// 		valuesToUpdate.push('CLOUD_SERVICES_TOKEN_URL');
// 	}

// 	if (valuesToUpdate.length) {
// 		window.alert(
// 			[
// 				'Please update the following values in your editor config',
// 				'to receive full access to Premium Features:',
// 				'',
// 				...valuesToUpdate.map(value => ` - ${value}`)
// 			].join('\n')
// 		);
// 	}
// }
