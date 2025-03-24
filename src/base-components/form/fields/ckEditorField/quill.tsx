// import { CKEditorProps } from "@/types";
// import dynamic from "next/dynamic";
// import React from "react";
// import { Controller } from "react-hook-form";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(
//   async () => {
//     const { default: RQ } = await import("react-quill");
//     const { default: Quill } = await import("quill");

//     const Delta = Quill.import("delta");
//     const Parchment = Quill.import("parchment");

//     const ParagraphStyle = new Parchment.StyleAttributor("style", "style", {
//       scope: Parchment.Scope.BLOCK,
//       whitelist: [
//         "display: flex",
//         "display: grid",
//         "justify-content: center",
//         "align-items: center",
//         "flex-direction: row",
//         "flex-direction: column",
//         "gap: 1rem",
//         "padding: 1rem",
//         "margin: 1rem",
//       ],
//     });
//     Quill.register(ParagraphStyle, true);

//     const modules = {
//       toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         ["bold", "italic", "underline", "strike"],
//         [{ color: [] }, { background: [] }],
//         [{ list: "ordered" }, { list: "bullet" }],
//         ["link", "image"],
//         ["clean"],
//       ],
//       clipboard: {
//         matchVisual: false,
//         matchers: [
//           [
//             "span",
//             (node, delta) => {
//               const style = node.getAttribute("style") || "";
//               const allowedStyles = ["background", "padding", "color"];
//               const filteredStyle = style
//                 .split(";")
//                 .filter((prop) => {
//                   const [key] = prop.split(":");
//                   return allowedStyles.includes(key.trim());
//                 })
//                 .join(";");
//               return delta.compose(
//                 new Delta().retain(delta.length(), { style: filteredStyle })
//               );
//             },
//           ],
//           [
//             "p",
//             (node, delta) => {
//               const style = node.getAttribute("style") || "";
//               const allowedStyles = [
//                 "display",
//                 "flex-direction",
//                 "justify-content",
//                 "align-items",
//                 "gap",
//                 "padding",
//                 "margin",
//               ];
//               const filteredStyle = style
//                 .split(";")
//                 .filter((prop) => {
//                   const [key] = prop.split(":");
//                   return allowedStyles.includes(key.trim());
//                 })
//                 .join(";");
//               return delta.compose(
//                 new Delta().retain(delta.length(), { style: filteredStyle })
//               );
//             },
//           ],
//         ],
//       },
//     };

//     const formats = [
//       "header",
//       "bold",
//       "italic",
//       "underline",
//       "strike",
//       "list",
//       "bullet",
//       "link",
//       "image",
//       "background",
//       "color",
//     ];

//     return function ForwardedQuill(props: any) {
//       return <RQ {...props} modules={modules} formats={formats} />;
//     };
//   },
//   {
//     ssr: false,
//     loading: () => <div className="quill-loading">Loading editor...</div>,
//   }
// );

// export const QuillEditor = ({
//   id,
//   value: defaultValue,
//   control,
//   name,
//   trigger,
//   isTaskEditor,
//   allowEmojis,
// }: CKEditorProps) => {
//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue={defaultValue}
//       render={({ field, fieldState: { error } }) => {
//         return (
//           <div className="quill-container">
//             <ReactQuill
//               theme="snow"
//               value={field.value || ""}
//               onChange={(content) => {
//                 field.onChange(content);
//                 if (trigger) trigger(name);
//               }}
//               style={{ minHeight: "200px" }}
//             />
//             {error && <div className="error-message">{error.message}</div>}
//           </div>
//         );
//       }}
//     />
//   );
// };


// import { CKEditorProps } from "@/types";
// import dynamic from "next/dynamic";
// import React from "react";
// import { Controller } from "react-hook-form";
// import "react-quill/dist/quill.snow.css";

// const ReactQuill = dynamic(
//   async () => {
//     const { default: RQ } = await import("react-quill");
//     const { default: Quill } = await import("quill");

//     // Simple modules configuration without style filtering
//     const modules = {
//       toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         ["bold", "italic", "underline", "strike"],
//         [{ color: [] }, { background: [] }],
//         [{ list: "ordered" }, { list: "bullet" }],
//         ["link", "image"],
//         ["clean"]
//       ],
//       clipboard: {
//         // Disable all filtering to preserve all styles
//         matchVisual: false
//       }
//     };

//     const formats = [
//       "header",
//       "bold", "italic", "underline", "strike",
//       "list", "bullet",
//       "link", "image",
//       "background", "color"
//     ];

//     return function ForwardedQuill(props: any) {
//       return <RQ {...props} modules={modules} formats={formats} />;
//     };
//   },
//   {
//     ssr: false,
//     loading: () => <div className="quill-loading">Loading editor...</div>,
//   }
// );

// export const QuillEditor = ({
//   id,
//   value: defaultValue,
//   control,
//   name,
//   trigger,
//   isTaskEditor,
//   allowEmojis,
// }: CKEditorProps) => {
//   return (
//     <Controller
//       name={name}
//       control={control}
//       defaultValue={defaultValue}
//       render={({ field, fieldState: { error } }) => {
//         return (
//           <div className="quill-container">
//             <ReactQuill
//               theme="snow"
//               value={"<p style='display: flex; padding: 10px; justify-content: center;'><span>1</span><span>1</span></p>"}
//               onChange={(content) => {
//                 field.onChange(content);
//                 if (trigger) trigger(name);
//               }}
//               style={{ minHeight: "200px" }}
//               // This preserves all HTML including styles
//               preserveWhitespace={true}
//             />
//             {error && <div className="error-message">{error.message}</div>}
//           </div>
//         );
//       }}
//     />
//   );
// };

import { CKEditorProps } from "@/types";
import dynamic from "next/dynamic";
import React, { useEffect, useRef } from "react";
import { Controller } from "react-hook-form";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(
  async () => {
    const { default: RQ } = await import("react-quill");
    return RQ;
  },
  {
    ssr: false,
    loading: () => <div className="quill-loading">Loading editor...</div>,
  }
);

export const QuillEditor = ({
  id,
  value: defaultValue,
  control,
  name,
  trigger,
  isTaskEditor,
  allowEmojis,
}: CKEditorProps) => {
  const quillRef = useRef<any>(null);

  useEffect(() => {
    if (quillRef.current) {
      const quill = quillRef.current?.getEditor();
      quill.clipboard.dangerouslyPasteHTML(
        "<p style='display: flex; padding: 10px; justify-content: center;'><span>1</span><span>1</span></p>"
      );
    }
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => {
        return (
          <div className="quill-container">
            <ReactQuill
              ref={quillRef}
              theme="snow"
              value={field.value || ""}
              onChange={(content, delta, source, editor) => {
                if (source === "user") {
                  field.onChange(content);
                  if (trigger) trigger(name);
                }
              }}
              modules={{
                toolbar: [
                  [{ header: [1, 2, 3, false] }],
                  ["bold", "italic", "underline", "strike"],
                  [{ color: [] }, { background: [] }],
                  [{ list: "ordered" }, { list: "bullet" }],
                  ["link", "image"],
                  ["clean"]
                ],
                clipboard: {
                  matchVisual: false
                }
              }}
              formats={[
                "header",
                "bold", "italic", "underline", "strike",
                "list", "bullet",
                "link", "image",
                "background", "color"
              ]}
              style={{ minHeight: "200px" }}
            />
            {error && <div className="error-message">{error.message}</div>}
          </div>
        );
      }}
    />
  );
};