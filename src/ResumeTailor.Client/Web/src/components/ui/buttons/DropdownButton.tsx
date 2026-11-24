import Button from "./Button";
import { useId, useRef, useState } from "react";
import { useDropdownContext } from "../../../contexts/DropdownContext";
import type { ButtonProps } from "./Button";
import DropdownContainer from "../dropdowns/DropdownContainer";
import { createPortal } from "react-dom";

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

  const buttonRef = useRef<HTMLDivElement>(null);
  const [buttonRect, setButtonRect] = useState<DOMRect | null>(null);

  const [localOpen, setLocalOpen] = useState(false);

  const isOpen = context ? context.openId === id : localOpen;

  const toggleDropdown = () => {
    if (!isOpen && buttonRef.current) {
      const button = buttonRef.current.querySelector("button");

      if (button) {
        setButtonRect(button.getBoundingClientRect());
      }
    }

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
      ref={buttonRef}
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
        buttonRect &&
        createPortal(
          <div
            data-dropdown-id={id}
            className="dropdown-container dropdown-container--portal"
            onClick={() => {
              if (closeOnClick) {
                closeDropdown();
              }
            }}
            style={
              {
                top: buttonRect.bottom,
                "--dropdown-left": `${buttonRect.left}px`,
              } as React.CSSProperties
            }
          >
            {children}
          </div>,
          document.body,
        )}
    </div>
  );
};

export default DropdownButton;
