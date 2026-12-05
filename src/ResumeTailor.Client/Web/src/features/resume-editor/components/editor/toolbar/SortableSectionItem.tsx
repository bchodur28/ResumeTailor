import { useSortable } from "@dnd-kit/react/sortable";
import { GripVertical, ChevronUp, ChevronDown } from "react-bootstrap-icons";

import {
  ResumeSectionTypeLabels,
  type ResumeSectionTypeValue,
} from "@/models/common/ResumeSectionType";

type SortableSectionItemProps = {
  section: ResumeSectionTypeValue;
  index: number;
  canMoveUp: boolean;
  canMoveDown: boolean;
  onMoveUp: () => void;
  onMoveDown: () => void;
};

const SortableSectionItem = ({
  section,
  index,
  canMoveUp,
  canMoveDown,
  onMoveUp,
  onMoveDown,
}: SortableSectionItemProps) => {
  const { ref, handleRef, isDragging } = useSortable({
    id: section,
    index,
  });

  const label = ResumeSectionTypeLabels[section];

  return (
    <div
      ref={ref}
      className={`flex items-center gap-3 rounded-md border
        border-gray-200 bg-white px-3 py-2
        ${isDragging ? "opacity-50" : ""}`}
    >
      <button
        ref={handleRef}
        type="button"
        className="cursor-grab touch-none text-slate-500
          active:cursor-grabbing"
        aria-label={`Reorder ${label}`}
      >
        <GripVertical size={20} />
      </button>

      <span className="flex-1 select-none">{label}</span>

      <div className="flex items-center gap-1">
        <button
          type="button"
          disabled={!canMoveUp || isDragging}
          onClick={onMoveUp}
          aria-label={`Move ${label} up`}
          className="rounded p-1.5 text-slate-600
            hover:bg-slate-100
            disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronUp size={16} />
        </button>

        <button
          type="button"
          disabled={!canMoveDown || isDragging}
          onClick={onMoveDown}
          aria-label={`Move ${label} down`}
          className="rounded p-1.5 text-slate-600
            hover:bg-slate-100
            disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
};

export default SortableSectionItem;
