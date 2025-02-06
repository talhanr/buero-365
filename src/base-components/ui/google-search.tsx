import moment from "moment";
import { Task } from "@/types/contract";
import { useEffect, useRef, useState } from "react";
import { useOutsideClick } from "@/utils/hooks";
import { combineClasses } from "@/utils/utility";
import { CompanyLogoLoader } from "./loader/company-logo-loader";
import { SearchIcon } from "@/assets/svgs/components/search-icon";
import { SearchStateIcon } from "@/assets/svgs/components/search-state-icon";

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
  onSearchQueryChange,
  onContractTaskDetail,
  loading,
}: GoogleCustomSearchProps) => {
  const [query, setQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const ref = useOutsideClick<HTMLDivElement>(() => {
    // setQuery("");
    setIsFocused(false);
    setActiveIndex(0);
  });

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (onSearchQueryChange) {
      onSearchQueryChange(query);
    }
  }, [query, onSearchQueryChange]);

  useEffect(() => {
    const handleClearSearch = () => {
      setQuery("");
      setIsFocused(false);
    };

    window.addEventListener("clearSearchQuery", handleClearSearch);

    return () => {
      window.removeEventListener("clearSearchQuery", handleClearSearch);
    };
  }, []);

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

    // setQuery(task.title);
    setIsFocused(false);
  };

  const dotDefaultClasses = combineClasses(
    `min-h-3 min-w-3 rounded-full flex-shrink-0`
  );

  const groupTasksByDate = (tasks: Task[]) => {
    return tasks?.reduce((acc: Record<string, Task[]>, task) => {
      // if task has no start date, skip
      if (!task?.date?.length || !task.date[0]?.startDate) return acc;

      const taskDate = moment(task?.date[0]?.startDate)?.format("MMMM D, YYYY");

      if (!acc[taskDate]) {
        acc[taskDate] = [];
      }

      acc[taskDate]?.push(task);

      acc[taskDate]?.sort(
        (a, b) =>
          moment(a?.date[0]?.startDate).valueOf() -
          moment(b?.date[0]?.startDate).valueOf()
      );

      return acc;
    }, {});
  };

  const groupedTasks = taskQuery && groupTasksByDate(taskQuery);
  const sortedDates =
    groupedTasks &&
    Object?.keys(groupedTasks)?.sort(
      (a, b) =>
        moment(b, "MMMM D, YYYY").valueOf() -
        moment(a, "MMMM D, YYYY").valueOf()
    );

  const handleClearInput = (event: React.MouseEvent) => {
    event.stopPropagation();
    setQuery("");
    setIsFocused(true);

    setTimeout(() => {
      inputRef.current?.focus();
    }, 0);
  };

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
          ref={inputRef}
          id="googleSearchInput"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder ? placeholder : translate("common.search")}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setTimeout(() => {
              if (!ref.current?.contains(e.relatedTarget)) {
                setIsFocused(false);
              }
            }, 200);
          }}
          className={`w-full pl-10 pr-4 py-[6px] text-lg rounded-t-[24px] rounded-b-[24px] shadow-lg outline-none
    focus:shadow-lg active:shadow-lg focus:rounded-b-none active:rounded-b-none ${
      query?.length > 0 && "rounded-b-none"
    }`}
        />

        {query && (
          <div
            className={`absolute top-1/2 right-5 transform -translate-y-1/2 cursor-pointer`}
            onClick={handleClearInput}
            title={translate("pdf.clear")}
          >
            <svg
              id="cancel-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="22"
              height="22"
              viewBox="0 0 24 24"
            >
              <circle
                id="Ellipse_269"
                data-name="Ellipse 269"
                cx="12"
                cy="12"
                r="12"
                fill="#F00"
              />
              <path
                id="Path_19960"
                data-name="Path 19960"
                d="M128.622,128.622a1.177,1.177,0,0,1-1.65,0l-3.825-3.825-3.825,3.825a1.167,1.167,0,0,1-1.65-1.65l3.825-3.825-3.825-3.825a1.167,1.167,0,0,1,1.65-1.65l3.825,3.825,3.825-3.825a1.167,1.167,0,0,1,1.65,1.65l-3.825,3.825,3.825,3.825A1.177,1.177,0,0,1,128.622,128.622Z"
                transform="translate(-111.146 -111.146)"
                fill="#FFF"
              />
            </svg>
          </div>
        )}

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
                    sortedDates?.map((date, index) => {
                      return (
                        <div key={date}>
                          <p
                            className={`bg-[#f3f3f3] p-3 text-sm font-semibold mx-2 rounded-lg ${
                              index === 0 && "mt-1"
                            }`}
                          >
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
                                    className={`-mt-1 text-[#393939] font-semibold text-[10px] xMini:text-sm whitespace-nowrap overflow-hidden text-ellipsis w-[450px]`}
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
