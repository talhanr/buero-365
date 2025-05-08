// /**
//  * This configuration was generated using the CKEditor 5 Builder. You can modify it anytime using this link:
//  * https://ckeditor.com/ckeditor-5/builder/#installation/NoNgNARATAdALDADBSBGKqCcI5bgdgA4pEo4BWdVc8zOKfTRcjExOqSnAqFCAUwB2KRGGCowo0ROkBdSIgBmAZkXkcEWUA==
//  */

// import { useState, useEffect, useRef, useMemo } from "react";
// import { CKEditor } from "@ckeditor/ckeditor5-react";
// import {
//   ClassicEditor,
//   Alignment,
//   Autoformat,
//   AutoImage,
//   Autosave,
//   BlockQuote,
//   Bold,
//   Bookmark,
//   Code,
//   CodeBlock,
//   Emoji,
//   Essentials,
//   FindAndReplace,
//   FontBackgroundColor,
//   FontColor,
//   FontFamily,
//   FontSize,
//   FullPage,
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
//   Subscript,
//   Superscript,
//   Table,
//   TableCaption,
//   TableCellProperties,
//   TableColumnResize,
//   TableProperties,
//   TableToolbar,
//   TextPartLanguage,
//   TextTransformation,
//   Title,
//   TodoList,
//   Underline,
//   WordCount,
// } from "ckeditor5";

// import "ckeditor5/ckeditor5.css";
// import { CKEditorBoxProps } from "@/types";

// /**
//  * Create a free account with a trial: https://portal.ckeditor.com/checkout?plan=free
//  */
// const LICENSE_KEY = "GPL"; // or <YOUR_LICENSE_KEY>.

// export default function CustomCkEditor({
//   field,
//   allowEmojis,
//   data,
//   isTaskEditor,
//   trigger,
// }: CKEditorBoxProps) {
//   const editorContainerRef = useRef(null);
//   const editorRef = useRef(null);
//   const [isLayoutReady, setIsLayoutReady] = useState(false);

//   useEffect(() => {
//     setIsLayoutReady(true);

//     return () => setIsLayoutReady(false);
//   }, []);

//   const { editorConfig } = useMemo(() => {
//     if (!isLayoutReady) {
//       return {};
//     }

//     return {
//       editorConfig: {
//         toolbar: {
//           items: [
//             // "sourceEditing",
//             // "showBlocks",
//             // "findAndReplace",
//             // "textPartLanguage",
//             // "fullscreen",
//             // "|",
//             "heading",
//             // "|",
//             "fontSize",
//             // "fontFamily",
//             "fontColor",
//             "bold",
//             "italic",
//             "underline",
//             "fontBackgroundColor",
//             // "strikethrough",
//             // "subscript",
//             // "superscript",
//             // "code",
//             // "removeFormat",
//             "|",
//             (allowEmojis && "emoji") || "|",
//             // "specialCharacters",
//             // "horizontalLine",
//             "link",
//             // "bookmark",
//             // "insertImageViaUrl",
//             // "mediaEmbed",
//             // "insertTableLayout",
//             // "highlight",
//             "blockQuote",
//             // "codeBlock",
//             // "htmlEmbed",
//             "alignment",
//             "|",
//             "bulletedList",
//             "numberedList",
//             "insertTable",
//             // "todoList",
//             // "outdent",
//             // "indent",
//           ],
//           shouldNotGroupWhenFull: true,
//         },
//         plugins: [
//           Alignment,
//           Autoformat,
//           AutoImage,
//           Autosave,
//           BlockQuote,
//           Bold,
//           Bookmark,
//           Code,
//           CodeBlock,
//           Emoji,
//           Essentials,
//           FindAndReplace,
//           FontBackgroundColor,
//           FontColor,
//           FontFamily,
//           FontSize,
//           FullPage,
//           GeneralHtmlSupport,
//           Heading,
//           Highlight,
//           HorizontalLine,
//           HtmlComment,
//           HtmlEmbed,
//           ImageBlock,
//           ImageCaption,
//           ImageInline,
//           ImageInsertViaUrl,
//           ImageResize,
//           ImageStyle,
//           ImageTextAlternative,
//           ImageToolbar,
//           Indent,
//           IndentBlock,
//           Italic,
//           Link,
//           LinkImage,
//           List,
//         //   ListProperties,
//           Markdown,
//           MediaEmbed,
//           Mention,
//           Paragraph,
//           PasteFromMarkdownExperimental,
//           PasteFromOffice,
//           PlainTableOutput,
//           RemoveFormat,
//           ShowBlocks,
//           SourceEditing,
//           SpecialCharacters,
//           SpecialCharactersArrows,
//           SpecialCharactersCurrency,
//           SpecialCharactersEssentials,
//           SpecialCharactersLatin,
//           SpecialCharactersMathematical,
//           SpecialCharactersText,
//           Strikethrough,
//           Subscript,
//           Superscript,
//           Table,
//           TableCaption,
//           TableCellProperties,
//           TableColumnResize,
//           TableProperties,
//           TableToolbar,
//           TextPartLanguage,
//           TextTransformation,
//           // Title,
//           TodoList,
//           Underline,
//           //   WordCount,
//         ],
//         fontFamily: {
//           supportAllValues: true,
//         },
//         // fullscreen: {
//         //   onEnterCallback: (container: any) =>
//         //     container.classList
//         //       .add
//         //       //   "editor-container",
//         //       //   "editor-container_classic-editor",
//         //       //   "editor-container_include-word-count",
//         //       //   "editor-container_include-fullscreen",
//         //       //   "main-container"
//         //       (),
//         // },
//         fontSize: {
//           options: [7, 8, 10, 12, 14, 16, 18, 20, 22],
//           supportAllValues: true,
//         },
//         heading: {
//           options: [
//             {
//               model: "paragraph",
//               title: "Paragraph",
//               class: "ck-heading_paragraph",
//             },
//             {
//               model: "heading1",
//               view: "h1",
//               title: "Heading 1",
//               class: "ck-heading_heading1",
//             },
//             {
//               model: "heading2",
//               view: "h2",
//               title: "Heading 2",
//               class: "ck-heading_heading2",
//             },
//             {
//               model: "heading3",
//               view: "h3",
//               title: "Heading 3",
//               class: "ck-heading_heading3",
//             },
//             {
//               model: "heading4",
//               view: "h4",
//               title: "Heading 4",
//               class: "ck-heading_heading4",
//             },
//             {
//               model: "heading5",
//               view: "h5",
//               title: "Heading 5",
//               class: "ck-heading_heading5",
//             },
//             {
//               model: "heading6",
//               view: "h6",
//               title: "Heading 6",
//               class: "ck-heading_heading6",
//             },
//           ],
//         },
//         htmlSupport: {
//           allow: [
//             {
//               name: /^.*$/,
//               styles: true,
//               attributes: true,
//               classes: true,
//             },
//           ],
//         },
//         image: {
//           toolbar: [
//             "toggleImageCaption",
//             "imageTextAlternative",
//             "|",
//             "imageStyle:inline",
//             "imageStyle:wrapText",
//             "imageStyle:breakText",
//             "|",
//             "resizeImage",
//           ],
//         },
//         initialData: field.value || data || "",
//         licenseKey: LICENSE_KEY,
//         link: {
//           addTargetToExternalLinks: true,
//           defaultProtocol: "https://",
//           decorators: {
//             toggleDownloadable: {
//               mode: "manual",
//               label: "Downloadable",
//               attributes: {
//                 download: "file",
//               },
//             },
//           },
//         },
//         list: {
//           properties: {
//             styles: true,
//             startIndex: true,
//             reversed: true,
//           },
//         },
//         mention: {
//           feeds: [
//             {
//               marker: "@",
//               feed: [
//                 /* See: https://ckeditor.com/docs/ckeditor5/latest/features/mentions.html */
//               ],
//             },
//           ],
//         },
//         placeholder: translate("common.editor_placeholder"),
//         table: {
//           contentToolbar: [
//             "tableColumn",
//             "tableRow",
//             "mergeTableCells",
//             "tableProperties",
//             "tableCellProperties",
//           ],
//         },
//       },
//     };
//   }, [isLayoutReady]);

//   return (
//     <div className="main-container-editor relative">
//       <div ref={editorContainerRef}>
//         <div className="h-full">
//           <div ref={editorRef}>
//             {editorConfig && (
//               <CKEditor
//                 data={field.value || data || ""}
//                 onChange={(event, editor) => {
//                   field.onChange(editor.getData());
//                 }}
//                 editor={ClassicEditor}
//                 config={editorConfig as any}
//                 onReady={(editor) => {
//                   if (!editor) {
//                     console.error("laoding instance");
//                     return;
//                   }
//                   field.onChange(field.value);

//                   const ckContent = editor.ui.getEditableElement();

//                   if (isTaskEditor && ckContent) {
//                     // Apply the custom class initially
//                     ckContent.classList.add("custom-task-content");

//                     // Ensure the class persists with a MutationObserver
//                     const observer = new MutationObserver(() => {
//                       if (
//                         !ckContent.classList.contains("custom-task-content")
//                       ) {
//                         ckContent.classList.add("custom-task-content");
//                       }
//                     });

//                     observer.observe(ckContent, {
//                       attributes: true, // Watch for attribute changes
//                       attributeFilter: ["class"], // Specifically monitor the "class" attribute
//                     });

//                     // Reapply class on specific CKEditor events
//                     editor.model.document.on("change:data", () => {
//                       ckContent.classList.add("custom-task-content");
//                     });

//                     editor.editing.view.document.on("blur", () => {
//                       ckContent.classList.add("custom-task-content");
//                     });

//                     editor.editing.view.document.on("focus", () => {
//                       ckContent.classList.add("custom-task-content");
//                     });

//                     // Cleanup the observer when the editor is destroyed
//                     editor.on("destroy", () => {
//                       observer.disconnect();
//                     });
//                   }
//                 }}
//                 onError={(error, errorDetails) => {
//                   trigger?.(field.name);
//                 }}
//               />
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
