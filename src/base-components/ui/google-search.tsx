import { Task } from "@/types/contract";
import { useEffect, useState } from "react";
import { useOutsideClick } from "@/utils/hooks";
import { combineClasses } from "@/utils/utility";
import { CompanyLogoLoader } from "./loader/company-logo-loader";
import { SearchIcon } from "@/assets/svgs/components/search-icon";
import { SearchStateIcon } from "@/assets/svgs/components/search-state-icon";
import moment from "moment";

export interface GoogleCustomSearchProps {
  containerClassName?: string;
  placeholder?: string;
  taskQuery?: Task[];
  onTaskQuery?: React.Dispatch<React.SetStateAction<Task[]>>;
  onSearchQueryChange?: (query: string) => void;
  onContractTaskDetail?: (
    taskID: string,
    clickedStartDate: string,
    clickedEndDate: string
  ) => void;
  loading: boolean;
}

export const GoogleCustomSearch = ({
  containerClassName,
  placeholder,
  taskQuery,
  onTaskQuery,
  onSearchQueryChange,
  onContractTaskDetail,
  loading,
}: GoogleCustomSearchProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const ref = useOutsideClick<HTMLDivElement>(() => {
    setQuery("");
    setIsFocused(false);
    setActiveIndex(0);
  });

  useEffect(() => {
    if (onSearchQueryChange) {
      onSearchQueryChange(query);
    }
  }, [query, onSearchQueryChange]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!taskQuery || taskQuery.length === 0) return;

    if (e.key === "ArrowDown") {
      setActiveIndex((prev) => {
        const nextIndex = Math.min(prev + 1, taskQuery.length - 1);
        scrollToItem(nextIndex);
        return nextIndex;
      });
    } else if (e.key === "ArrowUp") {
      setActiveIndex((prev) => {
        const nextIndex = Math.max(prev - 1, 0);
        scrollToItem(nextIndex);
        return nextIndex;
      });
    } else if (e.key === "Enter") {
      handleSelect(taskQuery[activeIndex]);
    }
  };

  const scrollToItem = (index: number) => {
    const container = document.getElementById("taskQueryList");
    if (!container) return;

    const activeItem = container.children[index] as HTMLElement;
    if (activeItem) {
      activeItem.scrollIntoView({
        block: "nearest",
        inline: "nearest",
      });
    }
  };

  const handleSelect = (task: Task) => {
    if (task?.date?.length > 0) {
      const firstDate = task?.date[0];

      onContractTaskDetail &&
        onContractTaskDetail(
          task?.id,
          firstDate?.startDate,
          firstDate?.endDate
        );
    }

    setQuery(task.title);
    setIsFocused(false);
    setActiveIndex(0);
    onTaskQuery && onTaskQuery([]);
  };

  const dotDefaultClasses = combineClasses(
    `min-h-3 min-w-3 rounded-full flex-shrink-0`
  );

  const groupTasksByDate = (tasks: Task[]) => {
    return tasks?.reduce((acc: Record<string, Task[]>, task) => {
      const taskDate = moment(task?.date[0]?.startDate)?.format("MMMM D, YYYY");

      if (!acc[taskDate]) {
        acc[taskDate] = [];
      }

      acc[taskDate]?.push(task);
      return acc;
    }, {});
  };

  const groupedTasks = taskQuery && groupTasksByDate(taskQuery);
  const sortedDates =
    groupedTasks &&
    Object?.keys(groupedTasks)?.sort(
      (a, b) => new Date(b)?.getTime() - new Date(a)?.getTime()
    );

  return (
    <div
      className={combineClasses("flex justify-center", containerClassName)}
      ref={ref}
    >
      <div className="relative w-full md:w-[500px]">
        <SearchIcon
          containerClassName="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
          size={25}
        />
        <input
          id="googleSearchInput"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder ? placeholder : translate("common.search")}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
          className={`w-full pl-10 pr-4 py-[6px] text-lg rounded-t-[24px] rounded-b-[24px] shadow-lg outline-none
    focus:shadow-lg active:shadow-lg focus:rounded-b-none active:rounded-b-none ${
      query?.length > 0 && "rounded-b-none"
    }`}
        />

        {isFocused && loading ? (
          <div className="absolute w-full h-[400px] flex items-center justify-center flex-col bg-white rounded-b-lg z-10 shadow-lg">
            <CompanyLogoLoader />
          </div>
        ) : (
          <>
            {isFocused && query?.length === 0 ? (
              <div className="absolute w-full h-[400px] flex items-center justify-center flex-col bg-white rounded-b-lg z-10 shadow-lg">
                <SearchStateIcon
                  containerClassName="h-[150px] w-[150px]"
                  textColorClassName="#4a13e7"
                />
                <p className="text-red-500">{translate("common.noQueryMsg")}</p>
              </div>
            ) : isFocused && taskQuery?.length === 0 ? (
              <div className="absolute w-full h-[400px] flex items-center justify-center flex-col bg-white rounded-b-lg z-10 shadow-lg">
                <SearchStateIcon
                  containerClassName="h-[150px] w-[150px]"
                  textColorClassName="#BB060B"
                />
                <p className="text-red-500">
                  {translate("common.noQueryDataMsg")}
                </p>
              </div>
            ) : query?.length > 0 ? (
              <div className="pr-[2px] pb-1 mt-[1px] absolute w-full z-10 bg-white rounded-b-lg shadow-lg">
                <div
                  id="taskQueryList"
                  className="min-h-[550px] max-h-[550px] overflow-y-auto overflow-x-hidden dashboard_scrollbar"
                >
                  {sortedDates &&
                    sortedDates?.map((date) => {
                      return (
                        <div key={date}>
                          <p className="bg-[#f3f3f3] p-3 text-sm font-semibold">
                            {date}
                          </p>

                          {groupedTasks[date]?.map((item, index) => {
                            const startMoment = moment(
                              item?.date[0]?.startDate
                            );
                            const formattedStartTime =
                              startMoment.format("HH:mm");

                            return (
                              <div
                                key={item.id}
                                onClick={() => handleSelect(item)}
                                className={`p-3 cursor-pointer flex items-start gap-x-3 hover:bg-tableRowBg`}
                              >
                                <div
                                  className={dotDefaultClasses}
                                  style={{
                                    backgroundColor: item?.colour || "#ccc",
                                    height: "13px",
                                    width: "13px",
                                  }}
                                />

                                <div className="w-full">
                                  <p
                                    className={`-mt-1 text-[#393939] font-semibold text-[10px] xMini:text-sm truncate whitespace-nowrap overflow-hidden text-ellipsis w-[450px]`}
                                  >
                                    {item?.title}
                                  </p>

                                  <span>{formattedStartTime}</span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      );
                    })}
                </div>
              </div>
            ) : // <div className="pr-[2px] pb-1 mt-[1px] absolute w-full z-10 bg-white rounded-b-lg shadow-lg">
            //   <div
            //     id="taskQueryList"
            //     className="min-h-[550px] max-h-[550px] overflow-x-hidden overflow-y-auto dashboard_scrollbar"
            //   >
            //     {taskQuery?.map((item, index) => {
            //       const startMoment = moment(item?.date[0]?.startDate);
            //       const formattedStartTime = startMoment.format("HH:mm");

            //       return (
            //         <div
            //           key={item.id}
            //           onClick={() => handleSelect(item)}
            //           className={`p-3 cursor-pointer flex items-start gap-x-3 ${
            //             activeIndex === index
            //               ? "bg-tableRowBg"
            //               : "hover:bg-tableRowBg"
            //           }`}
            //         >
            //           <div
            //             className={dotDefaultClasses}
            //             style={{
            //               backgroundColor: item?.colour || "#ccc",
            //               height: "13px",
            //               width: "13px",
            //             }}
            //           />

            //           <div className="w-full">
            //             <p
            //               className={`-mt-1 text-[#393939] font-semibold text-[10px] xMini:text-sm truncate whitespace-nowrap overflow-hidden text-ellipsis w-[450px]`}
            //             >
            //               {item?.title}
            //             </p>

            //             <span>{formattedStartTime}</span>
            //           </div>
            //         </div>
            //       );
            //     })}
            //   </div>
            // </div>
            null}
          </>
        )}
      </div>
    </div>
  );
};
