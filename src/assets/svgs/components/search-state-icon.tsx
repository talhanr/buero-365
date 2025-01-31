import { combineClasses } from "@/utils/utility";

export interface SearchStateIconProps {
  containerClassName?: string;
  textColorClassName?: string;
}

export const SearchStateIcon = ({
  containerClassName,
  textColorClassName,
}: SearchStateIconProps) => {
  const containerClasses = combineClasses("w-fit", containerClassName);

  return (
    <svg
      id="Layer_1"
      data-name="Layer 1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={containerClasses}
    >
      <defs>
        <style>
          {`
              .cls-1 {
                fill:${textColorClassName};
                opacity: .1;
              }
  
              .cls-1, .cls-2 {
                stroke-width: 0px;
              }
  
              .cls-2 {
                fill: ${textColorClassName};
              }
            `}
        </style>
      </defs>
      <path
        className="cls-1"
        d="M256,464.99h0c-114.22,0-206.81-92.59-206.81-206.81h0c0-114.22,92.59-206.81,206.81-206.81h0c114.22,0,206.81,92.59,206.81,206.81h0c0,114.22-92.59,206.81-206.81,206.81Z"
      />
      <path
        className="cls-2"
        d="M389.24,160.5h0c-29.49,0-53.4-23.91-53.4-53.4h0c0-29.49,23.91-53.4,53.4-53.4h0c29.49,0,53.4,23.91,53.4,53.4h0c0,29.49-23.91,53.4-53.4,53.4Z"
      />
      <path
        className="cls-2"
        d="M72.31,431.81h0c-6.96,0-12.6-5.64-12.6-12.6h0c0-6.96,5.64-12.6,12.6-12.6h0c6.96,0,12.6,5.64,12.6,12.6h0c0,6.96-5.64,12.6-12.6,12.6Z"
      />
      <path
        className="cls-2"
        d="M273.27,166.07h-88.28c-11.66,0-21.11,9.44-21.11,21.11v118.98c0,11.68,9.44,21.12,21.11,21.12h62.49c-6.76-9.21-10.67-20.42-10.67-32.62,0-30.71,24.95-55.65,55.65-55.65.61,0,1.3,0,1.92.08v-51.91c0-11.66-9.44-21.11-21.11-21.11Z"
      />
      <g>
        <path
          className="cls-2"
          d="M292.47,334.95c-22.22,0-40.3-18.08-40.3-40.3s18.08-40.3,40.3-40.3,40.3,18.08,40.3,40.3-18.08,40.3-40.3,40.3Zm0-65.25c-13.76,0-24.95,11.19-24.95,24.95s11.19,24.95,24.95,24.95,24.95-11.19,24.95-24.95c-.01-13.76-11.2-24.95-24.95-24.95Z"
        />
        <path
          className="cls-2"
          d="M340.44,350.3c-1.97,0-3.93-.75-5.42-2.25l-24.95-24.95c-2.99-2.99-2.99-7.85,0-10.86,2.99-3.01,7.85-2.99,10.86,0l24.95,24.95c2.99,2.99,2.99,7.85,0,10.86-1.5,1.5-3.47,2.25-5.43,2.25Z"
        />
      </g>
    </svg>
  );
};
