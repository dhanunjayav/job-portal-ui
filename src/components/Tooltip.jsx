import { cloneElement, useId } from "react";

const bubblePosition = {
  start: "left-0",
  center: "left-1/2 -translate-x-1/2",
  end: "right-0",
};

const arrowPosition = {
  start: "left-4",
  center: "left-1/2 -translate-x-1/2",
  end: "right-4",
};

const Tooltip = ({ text, align = "center", children }) => {
  const id = useId();

  return (
    <span className="group relative inline-flex">
      {cloneElement(children, { "aria-describedby": id })}
      <span
        id={id}
        role="tooltip"
        className={`pointer-events-none absolute bottom-full z-20 mb-3 w-56 translate-y-1 rounded-xl border border-gray-700/60 bg-gray-800/95 px-4 py-3 text-xs leading-relaxed text-gray-300 opacity-0 shadow-xl backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 ${bubblePosition[align]}`}
      >
        {text}
        <span
          className={`absolute top-full -mt-1 h-2 w-2 rotate-45 border-b border-r border-gray-700/60 bg-gray-800 ${arrowPosition[align]}`}
        ></span>
      </span>
    </span>
  );
};

export default Tooltip;
