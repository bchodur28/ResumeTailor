import { twMerge } from "tailwind-merge";
import type { ToolbarAction } from "./Toolbar";

type ToolbarButtonProps = Omit<ToolbarAction, "children"> &
  React.ComponentPropsWithRef<"button"> & {
    isActive: boolean;
  };

const ToolbarButton = ({
  label,
  onClick,
  isActive,
  iconComponent: Icon,
  className,
  keepLabelVisible = false,
  ref,
}: ToolbarButtonProps) => {
  const canSlideOut = !keepLabelVisible && !!Icon;

  return (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      className={twMerge(
        "group flex items-center whitespace-nowrap shrink-0 py-2 px-3 font-medium rounded-full border text-slate-500 hover:border-blue-200 hover:bg-blue-50 hover:shadow-sm transition-all cursor-pointer",
        isActive ? "border-blue-200 bg-blue-50" : "border-transparent",
        className,
      )}
      onClick={() => onClick?.()}
    >
      {Icon && <Icon size={20} className="shrink-0" />}

      <span
        className={twMerge(
          "overflow-hidden whitespace-nowrap leading-normal transition-all duration-300 ease-in-out",
          Icon && "ml-2",
          canSlideOut &&
            "[@media(hover:hover)_and_(pointer:fine)]:max-w-0 [@media(hover:hover)_and_(pointer:fine)]:ml-0 group-hover:max-w-60 group-hover:ml-2 group-focus-visible:max-w-60 group-focus-visible:ml-2",
          canSlideOut &&
            isActive &&
            "[@media(hover:hover)_and_(pointer:fine)]:max-w-60 [@media(hover:hover)_and_(pointer:fine)]:ml-2",
        )}
      >
        {label}
      </span>
    </button>
  );
};

export default ToolbarButton;
