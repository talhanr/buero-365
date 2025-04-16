import { Form } from "@/base-components/form/form";
import useAddTask from "@/hooks/calendar/useAddTask";
import { useRouter } from "next/router";
import {
  useClickOutsideWithViewportCheck,
  useOutsideClick,
} from "@/utils/hooks";
import { useEffect, useState } from "react";
import { updateQuery } from "@/utils/update-query";

export interface AddTaskModalProps {
  onSuccess: () => void;
  onClose?: () => void;
  onUpdateSuccess: () => void;
  isUpdate?: boolean;
  onIsModal?: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AddContractTask = ({
  onClose,
  isUpdate,
  onSuccess,
  onUpdateSuccess,
  onIsModal,
}: AddTaskModalProps) => {
  const { locale } = useRouter();
  const router = useRouter();
  const handleOutsideClick = onClose ?? (() => {});
  const ref =
    useClickOutsideWithViewportCheck<HTMLDivElement>(handleOutsideClick);

  const { fields, onSubmit, handleSubmit, errors } = useAddTask({
    isUpdate,
    onSuccess,
    onUpdateSuccess,
    onIsModal,
  });

  const rightValue =
    locale === "en" ? "xMini:right-[225px]" : "xMini:right-[230px]";

  const [isWideScreen, setIsWideScreen] = useState(window.innerWidth > 730);

  useEffect(() => {
    const handleResize = () => {
      setIsWideScreen(window.innerWidth > 730);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);
  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose?.();
    }
  };

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <div
      className="absolute backdrop inset-0 bg-black w-screen h-screen z-[999] bg-opacity-20"
      onClick={handleBackdropClick}
    >
      <div
        className={`xs:hidden xMini:block absolute top-[125px] right-[210px] z-[9999] w-0 h-0 border-t-[12.5px] border-l-[18px] border-b-[12.5px] border-t-transparent border-b-transparent border-l-[#f3f3f3]`}
      ></div>
      <div
        className={`task-modal shadow-followUp absolute max-h-[805x] px-3 xMini:px-[18px] py-4 w-[90%] xMini:w-[375px] bg-[#f3f3f3] z-[9999] rounded-lg top-[200px] xMini:top-[110px] overflow-visible ${rightValue} ${
          isWideScreen ? "add-task-modale.remove" : "follow-up-container.remove"
        }`}
        // style={{ height: "calc(100vh - 100px)" }}
      >
        <Form
          formFields={fields}
          handleSubmit={handleSubmit}
          onSubmit={onSubmit}
          errors={errors}
        />
      </div>
    </div>
  );
};
