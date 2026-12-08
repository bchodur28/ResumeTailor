import React from "react";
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
};

const CollapsibleSection = ({
  title,
  optionalMessage,
  actions,
  children,
  openByDefault,
}: CollapsibleSectionProps) => {
  const [isCollapsed, setIsCollapsed] = React.useState(!openByDefault);

  return (
    <div className="flex flex-col primary-border rounded-lg">
      <div
        onClick={() => setIsCollapsed((prev) => !prev)}
        className="flex justify-between items-center px-4 py-2 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors duration-300"
      >
        <Heading
          variant="card"
          className="primary-color-dark flex items-center gap-2"
        >
          {title}
          <Text variant="caption">{optionalMessage}</Text>
        </Heading>
        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          {actions?.map((action, index) => (
            <Button
              key={index}
              label={action.label}
              onClick={() => {
                action.onClick();
                if (action.expandOnClick) {
                  setIsCollapsed(false);
                }
              }}
              iconComponent={action.iconComponent}
              styleType="edit"
              labelSlideOut={true}
              hideLabelOnMobile={action.hideLabelOnMobile}
            />
          ))}

          <Button
            label={isCollapsed ? "Show" : "Hide"}
            onClick={() => setIsCollapsed(!isCollapsed)}
            iconComponent={isCollapsed ? ChevronDown : ChevronUp}
            styleType="edit"
            labelSlideOut={true}
            hideLabelOnMobile={true}
          />
        </div>
      </div>
      {!isCollapsed && (
        <div className="px-4 pb-4">
          {/* Content to show when expanded */}
          {children}
        </div>
      )}
    </div>
  );
};

export default CollapsibleSection;
