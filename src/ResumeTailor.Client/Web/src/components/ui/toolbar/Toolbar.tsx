import type { Icon } from "react-bootstrap-icons";
import { useEffect, useRef, useState } from "react";
import ToolbarButton from "./ToolbarButton";

export type ToolbarAction = {
  actionId: string;
  label: string;
  iconComponent?: Icon;
  onClick?: () => void;
  children?: React.ReactNode | ((close: () => void) => React.ReactNode);
  className?: string;
  keepLabelVisible?: boolean;
};

type ToolbarProps = {
  actions: ToolbarAction[];
};

const Toolbar = ({ actions }: ToolbarProps) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [mobilePanelLeft, setMobilePanelLeft] = useState(0);
  const toolbarRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const buttonRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const [panelLeft, setPanelLeft] = useState(0);

  const activeAction = actions.find((action) => action.actionId === activeId);

  const dragRef = useRef({
    isDragging: false,
    startX: 0,
    scrollLeft: 0,
    hasMoved: false,
  });

  const handlePointerDown = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;

    const element = scrollRef.current;

    if (!element || element.scrollWidth <= element.clientWidth) return;

    dragRef.current = {
      isDragging: true,
      startX: event.clientX,
      scrollLeft: element.scrollLeft,
      hasMoved: false,
    };
  };

  const handlePointerMove = (event: React.PointerEvent) => {
    const element = scrollRef.current;
    const drag = dragRef.current;

    if (!drag.isDragging || !element) return;

    const distance = event.clientX - drag.startX;

    if (Math.abs(distance) > 5) {
      drag.hasMoved = true;
    }

    if (drag.hasMoved) {
      element.scrollLeft = drag.scrollLeft - distance;
    }
  };

  const handlePointerUp = () => {
    dragRef.current.isDragging = false;
  };

  const handleClickCapture = (event: React.MouseEvent) => {
    if (dragRef.current.hasMoved) {
      event.preventDefault();
      event.stopPropagation();
      dragRef.current.hasMoved = false;
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: PointerEvent) => {
      if (!toolbarRef.current?.contains(event.target as Node)) {
        setActiveId(null);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  const actionOnClick = (action: ToolbarAction) => {
    setActiveId((current) =>
      !action.children || current === action.actionId ? null : action.actionId,
    );

    action.onClick?.();
  };

  useEffect(() => {
    if (!activeId) return;

    const button = buttonRefs.current.get(activeId);
    const toolbar = toolbarRef.current;
    const scroll = scrollRef.current;
    const panel = panelRef.current;

    if (!button || !toolbar || !panel) return;

    const updatePosition = () => {
      const buttonRect = button.getBoundingClientRect();
      const toolbarRect = toolbar.getBoundingClientRect();

      const panelWidth = panel.offsetWidth;
      const viewportWidth = document.documentElement.clientWidth;
      const padding = 8;

      const buttonCenter = buttonRect.left + buttonRect.width / 2;
      const desiredLeft = buttonCenter - panelWidth / 2;

      const clampedLeft = Math.max(
        padding,
        Math.min(desiredLeft, viewportWidth - panelWidth - padding),
      );

      setPanelLeft(clampedLeft - toolbarRect.left);
      setMobilePanelLeft(8 - toolbarRect.left);
    };

    updatePosition();

    const observer = new ResizeObserver(updatePosition);

    observer.observe(button);
    observer.observe(toolbar);
    observer.observe(panel);

    scroll?.addEventListener("scroll", updatePosition);
    window.addEventListener("resize", updatePosition);

    return () => {
      observer.disconnect();
      scroll?.removeEventListener("scroll", updatePosition);
      window.removeEventListener("resize", updatePosition);
    };
  }, [activeId]);

  return (
    <div
      ref={toolbarRef}
      className="flex flex-col items-center relative min-w-0 w-full font-sans"
    >
      <div
        ref={scrollRef}
        className="max-w-full w-fit overflow-x-auto scrollbar-hidden bg-white border border-blue-200 p-0.5 rounded-full shadow-md select-none"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onClickCapture={handleClickCapture}
      >
        <nav className="flex gap-1 w-max">
          {actions.map((action) => (
            <ToolbarButton
              key={action.actionId}
              ref={(element) => {
                if (element) {
                  buttonRefs.current.set(action.actionId, element);
                } else {
                  buttonRefs.current.delete(action.actionId);
                }
              }}
              actionId={action.actionId}
              label={action.label}
              iconComponent={action.iconComponent}
              className={action.className}
              keepLabelVisible={action.keepLabelVisible}
              onClick={() => actionOnClick(action)}
              isActive={activeId === action.actionId}
            />
          ))}
        </nav>
      </div>

      {activeAction?.children && (
        <div
          ref={panelRef}
          style={
            {
              "--panel-left": `${panelLeft}px`,
              "--mobile-panel-left": `${mobilePanelLeft}px`,
            } as React.CSSProperties
          }
          className="bg-white border border-blue-200 rounded-lg
            min-w-30 w-[calc(100vw-16px)] sm:w-fit
            sm:max-w-[calc(100vw-16px)]
            mt-1 absolute top-full
            left-[var(--mobile-panel-left)]
            sm:left-[var(--panel-left)] z-50"
        >
          {typeof activeAction.children === "function"
            ? activeAction.children(() => setActiveId(null))
            : activeAction.children}
        </div>
      )}
    </div>
  );
};

export default Toolbar;
