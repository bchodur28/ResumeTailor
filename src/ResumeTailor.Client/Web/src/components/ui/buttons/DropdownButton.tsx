import Button from "./Button";
import { useId, useState } from "react";
import { useDropdownContext } from "../../../contexts/DropdownContext";
import type { ButtonProps } from "./Button";
import { createPortal } from "react-dom";
import {
  useFloating,
  autoUpdate,
  offset,
  flip,
  shift,
  size,
} from "@floating-ui/react-dom";

export type DropdownButtonProps = Omit<ButtonProps, "onClick"> & {
  children?: React.ReactNode;
  positionRelativeTo?: "button" | "container";
  closeOnClick?: boolean;
};

const DropdownButton = ({
  label,
  iconComponent,
  children,
  styleType,
  hideLabel,
  labelSlideOut,
  positionRelativeTo = "button",
  closeOnClick = false,
  hideLabelOnMobile,
  hideIconOnMobile,
  grow,
}: DropdownButtonProps) => {
  const id = useId();
  const context = useDropdownContext();

  const [localOpen, setLocalOpen] = useState(false);

  const isOpen = context ? context.openId === id : localOpen;

  const { refs, floatingStyles, isPositioned } = useFloating({
    open: isOpen,
    placement: "bottom-start",
    strategy: "fixed",
    whileElementsMounted: autoUpdate,
    middleware: [
      offset(4),
      flip({ padding: 8 }),
      shift({ padding: 8 }),
      size({
        padding: 8,
        apply({ availableHeight, availableWidth, elements }) {
          Object.assign(elements.floating.style, {
            maxHeight: `${Math.max(0, availableHeight)}px`,
            maxWidth: `${Math.max(0, Math.min(600, availableWidth))}px`,
            minWidth: `${Math.max(0, Math.min(300, availableWidth))}px`,
            overflowY: "auto",
          });
        },
      }),
    ],
  });

  const toggleDropdown = () => {
    if (context) {
      context.toggle(id);
    } else {
      setLocalOpen((prev) => !prev);
    }
  };

  const closeDropdown = () => {
    if (context) {
      context.close();
    } else {
      setLocalOpen(false);
    }
  };

  return (
    <div
      ref={refs.setReference}
      className={`
        dropdown-btn-container
        ${positionRelativeTo === "container" ? "dropdown-btn-container--parent-width" : ""}
        ${grow ? "dropdown-btn-container--grow" : ""}
      `}
    >
      <Button
        label={label}
        onClick={toggleDropdown}
        iconComponent={iconComponent}
        styleType={styleType}
        hideLabel={hideLabel}
        hideLabelOnMobile={hideLabelOnMobile}
        labelSlideOut={labelSlideOut}
        isActive={isOpen}
        hideIconOnMobile={hideIconOnMobile}
        grow={grow}
      />

      {isOpen &&
        createPortal(
          <div
            ref={refs.setFloating}
            data-dropdown-id={id}
            className="dropdown-container dropdown-container--portal"
            onClick={() => {
              if (closeOnClick) {
                closeDropdown();
              }
            }}
            style={{
              ...floatingStyles,
              visibility: isPositioned ? "visible" : "hidden",
            }}
          >
            {children}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default DropdownButton;
