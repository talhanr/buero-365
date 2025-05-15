import { CKEditorProps } from "@/types";
import dynamic from "next/dynamic";
import { Controller } from "react-hook-form";

const CustomCkEditorFree = dynamic(() => import("./custom-ckeditor-free"), {
  ssr: false,
});

export const FreeCkEditor = ({
  id,
  value: defaultValue,
  control,
  name,
  trigger,
  isTaskEditor,
  allowEmojis,
}: CKEditorProps) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => {
        return (
          <CustomCkEditorFree
            data={defaultValue}
            field={{
              ...field,
              onChange: (value: string) => {
                field.onChange(value);
              },
            }}
            id={id}
            type="Editor"
            isTaskEditor={isTaskEditor}
            name={"editor"}
            trigger={trigger}
            allowEmojis={allowEmojis}
          />
        );
      }}
    />
  );
};
