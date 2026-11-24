import React, { useRef, useState, useEffect } from "react";
import { DropdownContext } from "../../../contexts/DropdownContext";

type ButtonContainerProps = {
  children: React.ReactNode;
  hasStyle?: boolean;
  align?: "space-between" | "center";
  isRelative?: boolean;
};

const getAlignmentClass = (align?: "space-between" | "center") => {
  switch (align) {
    case "space-between":
      return "justify-between";
    case "center":
      return "justify-center";
    default:
      return "justify-start";
  }
};

const ButtonContainer = ({
  children,
  hasStyle,
  align,
  isRelative,
}: ButtonContainerProps) => {
  const [openId, setOpenId] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDragging = useRef(false);
  const hasMoved = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const toggle = (id: string) => {
    setOpenId((prevOpenId) => (prevOpenId === id ? null : id));
  };

  const close = () => {
    setOpenId(null);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;

    const container = containerRef.current;
    if (!container) return;
    if (container.scrollWidth <= container.clientWidth) return;

    isDragging.current = true;
    hasMoved.current = false;
    startX.current = e.clientX;
    scrollLeft.current = container.scrollLeft;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const container = containerRef.current;

    if (!isDragging.current || !container) return;

    const distance = e.clientX - startX.current;

    if (Math.abs(distance) > 5 && !hasMoved.current) {
      hasMoved.current = true;
      container.setPointerCapture(e.pointerId);
      container.classList.add("btn-container--dragging");
    }

    if (hasMoved.current) {
      container.scrollLeft = scrollLeft.current - distance;
    }
  };

  const stopDragging = () => {
    isDragging.current = false;
    containerRef.current?.classList.remove("btn-container--dragging");
  };

  const handleClickCapture = (e: React.MouseEvent<HTMLDivElement>) => {
    if (hasMoved.current) {
      e.preventDefault();
      e.stopPropagation();
      hasMoved.current = false;
    }
  };

  useEffect(() => {
    if (openId === null) return;

    const handleClickOutside = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;

      const isInsideContainer = containerRef.current?.contains(event.target);

      const isInsideDropdown =
        event.target
          .closest("[data-dropdown-id]")
          ?.getAttribute("data-dropdown-id") === openId;

      if (!isInsideContainer && !isInsideDropdown) {
        close();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [openId]);

  return (
    <DropdownContext.Provider value={{ openId, toggle, close }}>
      <div
        ref={containerRef}
        className={`btn-container ${hasStyle ? "btn-container--styled" : ""} ${getAlignmentClass(align)} ${isRelative ? "btn-container--relative" : "btn-container--absolute"}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDragging}
        onPointerLeave={stopDragging}
        onPointerCancel={stopDragging}
        onClickCapture={handleClickCapture}
      >
        {children}
      </div>
    </DropdownContext.Provider>
  );
};

export default ButtonContainer;
