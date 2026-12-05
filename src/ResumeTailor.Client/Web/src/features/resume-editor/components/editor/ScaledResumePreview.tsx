import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

type ScaledResumePreviewProps = {
  children: ReactNode;
  documentWidth?: number;
};

const ScaledResumePreview = ({
  children,
  documentWidth = 816,
}: ScaledResumePreviewProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const content = contentRef.current;

    if (!container || !content) return;

    const updateSize = () => {
      const availableWidth = container.clientWidth;

      const nextScale = Math.min(1, availableWidth / documentWidth);

      setScale(nextScale);
      setHeight(content.offsetHeight * nextScale);
    };

    const observer = new ResizeObserver(updateSize);

    observer.observe(container);
    observer.observe(content);

    updateSize();

    return () => observer.disconnect();
  }, [documentWidth]);

  return (
    <div ref={containerRef} className="relative z-10 w-full min-w-0">
      <div
        className="relative mx-auto resume-preview-wrapper"
        style={{
          width: documentWidth * scale,
          height,
        }}
      >
        <div
          ref={contentRef}
          style={
            {
              width: documentWidth,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              "--resume-scale": scale,
              "--resume-inverse-scale": scale > 0 ? 1 / scale : 1,
            } as CSSProperties
          }
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default ScaledResumePreview;
