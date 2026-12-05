import { DragDropProvider } from "@dnd-kit/react";
import { move } from "@dnd-kit/helpers";
import { useFormContext, useWatch } from "react-hook-form";

import type { UpdateResumeRequest } from "@/api/contracts/resumes/UpdateResumeRequest";
import type { ResumeSectionTypeValue } from "@/models/common/ResumeSectionType";
import SortableSectionItem from "../SortableSectionItem";

const SectionOrderingDropdown = () => {
  const { control, setValue } = useFormContext<UpdateResumeRequest>();

  const sectionOrder = useWatch({
    control,
    name: "appearance.sectionOrder",
  });

  const updateSectionOrder = (newOrder: ResumeSectionTypeValue[]) => {
    setValue("appearance.sectionOrder", newOrder, {
      shouldDirty: true,
    });
  };

  const moveSection = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;

    if (targetIndex < 0 || targetIndex >= sectionOrder.length) {
      return;
    }

    const newOrder = [...sectionOrder];

    [newOrder[index], newOrder[targetIndex]] = [
      newOrder[targetIndex],
      newOrder[index],
    ];

    updateSectionOrder(newOrder);
  };

  return (
    <div className="flex flex-col gap-3 p-3">
      <p className="text-sm text-slate-500">
        Drag sections or use the arrows to change their order on your resume.
      </p>

      <DragDropProvider
        onDragEnd={(event) => {
          if (event.canceled) return;

          updateSectionOrder(move(sectionOrder, event));
        }}
      >
        <div className="flex flex-col gap-2">
          {sectionOrder.map((section, index) => (
            <SortableSectionItem
              key={section}
              section={section}
              index={index}
              canMoveUp={index > 0}
              canMoveDown={index < sectionOrder.length - 1}
              onMoveUp={() => moveSection(index, -1)}
              onMoveDown={() => moveSection(index, 1)}
            />
          ))}
        </div>
      </DragDropProvider>
    </div>
  );
};

export default SectionOrderingDropdown;
