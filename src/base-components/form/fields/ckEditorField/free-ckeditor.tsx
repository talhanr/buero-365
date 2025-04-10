import { CKEditorProps } from "@/types";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Controller } from "react-hook-form";

// const CustomeCKEditorCalendar = dynamic(
//   () => import("./free-version-ck-editor-field-calendar"),
//   {
//     ssr: false,
//   }
// );

export const FreeCkEditor = ({
  id,
  value: defaultValue,
  control,
  name,
  trigger,
  isTaskEditor,
  allowEmojis,
}: CKEditorProps) => {
  const [isEditorLoaded, setIsEditorLoaded] = useState(false);
  console.log(isEditorLoaded, "isEditorLoaded");
  
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => {
        return (
          <>
            {/* {!isEditorLoaded && (
              <div className="flex items-center justify-center h-40 bg-gray-100 rounded-md">
                <span className="animate-spin border-4 border-gray-300 border-t-blue-500 rounded-full w-10 h-10"></span>
                <p className="ml-2 text-gray-600">
                  {translate("loading_editor")}
                </p>
              </div>
            )} */}

            {/* <CustomeCKEditorCalendar
              data={defaultValue}
              field={{
                ...field,
                onChange: (value: string) => {
                  field.onChange(value);
                  setIsEditorLoaded(true);
                },
              }}
              id={id}
              type="Editor"
              isTaskEditor={isTaskEditor}
              name={"editor"}
              trigger={trigger}
              allowEmojis={allowEmojis}
            /> */}
          </>
        );
      }}
    />
  );
};
