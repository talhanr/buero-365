import { CKEditorProps } from "@/types";
import dynamic from "next/dynamic";
import { Controller } from "react-hook-form";

const CustomeCKEditorCalendar = dynamic(() => import("./custom-ck-editor-field-calendar"), {
  ssr: false,
});

export const CkEditor = ({
  id,
  value: defaultValue,
  control,
  name,
  trigger,
  isTaskEditor,
  allowEmojis
}: CKEditorProps) => {
  return (
    <Controller
      name={name}
      control={control}
      defaultValue={defaultValue}
      render={({ field, fieldState: { error } }) => {
        return (
          <CustomeCKEditorCalendar
            data={defaultValue}
            field={field}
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
