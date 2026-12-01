import { useState } from "react";
import { ArrowCounterclockwise } from "react-bootstrap-icons";
import Button from "@/components/ui/buttons/Button";
import { ResumeEditorProvider } from "../contexts/ResumeEditorProvider";
import ResumeEditorLayout from "../components/editor/ResumeEditorLayout";
import { DEMO_DATA } from "./demoResume";

const ResumeEditorDemo = () => {
  const [resetKey, setResetKey] = useState(0);

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm text-gray-500">Interactive Demo</span>

        <Button
          label="Reset Demo"
          styleType="plain"
          iconComponent={ArrowCounterclockwise}
          onClick={() => setResetKey((current) => current + 1)}
        />
      </div>

      <ResumeEditorProvider key={resetKey} mode="demo" demoData={DEMO_DATA}>
        <ResumeEditorLayout embedded />
      </ResumeEditorProvider>

      <p className="text-center text-xs text-gray-500">
        Explore the editor using sample data. Changes are saved only for this
        session. AI analysis is illustrative and is not regenerated.
      </p>
    </div>
  );
};

export default ResumeEditorDemo;
