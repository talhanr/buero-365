import { combineClasses } from "@/utils/utility";

export interface DayViewProps {
  containerClassName?: string;
  borderColour?: string;
  titleColour?: string;
  timeColour?: string;
  title: string;
  time?: string;
  startTime?: string;
  backrgoundColour?: string;
  isMonthView?: boolean;
  showOnlyTitle?: boolean;
  fixedHeight?: boolean;
  showEndTime?: boolean;
  isWeekView?: boolean;
  hasStartTime?: boolean;
}

export const DayView = ({
  borderColour,
  containerClassName,
  backrgoundColour,
  time,
  title,
  isMonthView,
  showOnlyTitle = false,
  fixedHeight = false,
  isWeekView,
}: DayViewProps) => {
  const containerClasses = combineClasses(
    `flex flex-col  ${isWeekView ? "gap-y-2" : "gap-y-1"} p-1 cursor-pointer`,
    containerClassName
  );

  const eventHeight = isWeekView ? "100px" : fixedHeight ? "50px" : "100%";

  const finalColour =
    borderColour === "#F7C1BF"
      ? "#BB060B"
      : borderColour === "#D2E2FC"
      ? "#467EDB"
      : borderColour === "#CFF1C9"
      ? "#38AD38"
      : borderColour;

  const allowedBackgroundColors = ["#F7C1BF", "#D2E2FC", "#CFF1C9"];
  const finalBackgroundColour = allowedBackgroundColors.includes(
    backrgoundColour ?? ""
  )
    ? backrgoundColour
    : `${backrgoundColour || "#cccccc"}4D`;

  return (
    <div
      className={containerClasses}
      id="selected"
      style={{
        // backgroundColor: `${backrgoundColour || "#cccccc"}4D`,
        backgroundColor: `${finalBackgroundColour}`,
        borderLeft: isMonthView
          ? `3px solid ${finalColour || "#000"}`
          : undefined,
        borderTop: !isMonthView
          ? `3px solid ${finalColour || "#000"}`
          : undefined,
        height: eventHeight,
      }}
    >
      {isWeekView ? (
        <p
          className={`text-[#3C3C3C] font-normal text-[10px] xMini:text-sm break-all`}
          style={{
            color: finalColour || "#3C3C3C",
            height: "100%",
            overflow: "hidden",
            display: "-webkit-box",
            WebkitBoxOrient: "vertical",
            WebkitLineClamp: 2,
            whiteSpace: "normal",
          }}
        >
          {title}
        </p>
      ) : (
        <p className="text-[#3C3C3C] font-normal text-[10px] xMini:text-sm whitespace-nowrap overflow-hidden text-ellipsis">
          {title}
        </p>
      )}

      {!showOnlyTitle && (
        <p
          style={{
            color: finalColour || "#3C3C3C",
          }}
          className="text-[8px] xMini:text-xs whitespace-nowrap overflow-hidden text-ellipsis"
        >
          {time}
        </p>
      )}
    </div>
  );
};
