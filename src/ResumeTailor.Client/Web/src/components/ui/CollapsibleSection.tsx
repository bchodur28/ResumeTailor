import React, { useState } from "react";
import Button from "./buttons/Button";
import { ChevronDown, ChevronUp, type Icon } from "react-bootstrap-icons";
import Heading from "./typography/Heading";
import Text from "./typography/Text";

type CollapsibleSectionProps = {
  title: string;
  optionalMessage?: string;
  openByDefault?: boolean;
  actions?: {
    label: string;
    iconComponent?: Icon;
    onClick: () => void;
    expandOnClick?: boolean;
    hideLabelOnMobile?: boolean;
  }[];
  children: React.ReactNode;
  isOpen?: boolean;
  onOpenChange?: (isOpen: boolean) => void;
  hasContent?: boolean;
};

const CollapsibleSection = ({
  title,
  optionalMessage,
  actions,
  children,
  openByDefault,
  isOpen: controlledOpen,
  onOpenChange,
  hasContent = true,
}: CollapsibleSectionProps) => {
  const [internalOpen, setInternalOpen] = useState(openByDefault);

  const isOpen = controlledOpen ?? internalOpen;

  const setIsOpen = (nextOpen: boolean) => {
    if (controlledOpen === undefined) {
      setInternalOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };
  return (
    <div className="flex flex-col primary-border rounded-lg">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="flex justify-between items-center px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors duration-300"
      >
        <Heading
          variant="card"
          className="primary-color-dark flex items-center gap-2"
        >
          {title}
          <Text variant="caption">{optionalMessage}</Text>
        </Heading>
        <div className="flex items-center gap-4">
          <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
            {actions?.map((action, index) => (
              <Button
                key={index}
                label={action.label}
                onClick={() => {
                  action.onClick();
                  if (action.expandOnClick) {
                    setIsOpen(true);
                  }
                }}
                iconComponent={action.iconComponent}
                styleType="edit"
                labelSlideOut={true}
                hideLabelOnMobile={action.hideLabelOnMobile}
              />
            ))}

            {isOpen ? (
              <ChevronUp size={16} className="primary-color-dark" />
            ) : (
              <ChevronDown size={16} className="primary-color-dark" />
            )}
          </div>
        </div>
      </div>
      {isOpen && hasContent && (
        <div className="px-4 pb-4">
          {/* Content to show when expanded */}
          {children}
        </div>
      )}
    </div>
  );
};

export default CollapsibleSection;
