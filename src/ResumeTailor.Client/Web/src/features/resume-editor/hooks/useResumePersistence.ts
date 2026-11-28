import { useEffect, useRef, useState } from "react";
import { useFormContext } from "react-hook-form";

import type { UpdateResumeRequest } from "../../../api/contracts/resumes/UpdateResumeRequest";

import { useUpdateResume } from "../../../hooks/useUpdateResume";
import { useResumeEditorData } from "../contexts/ResumeEditorDataContext";
import { mapResumeToRequest } from "../mappers/mapResumeToRequest";

type PersistenceAction = "save" | "revert";

export const useResumePersistence = () => {
  const { resumeId, resumeDetails, setSavedResume } = useResumeEditorData();

  const {
    handleSubmit,
    reset,
    formState: { isDirty, isReady },
  } = useFormContext<UpdateResumeRequest>();

  const updateResumeMutation = useUpdateResume(resumeId);

  const lastSavedRef = useRef<UpdateResumeRequest | null>(null);

  const [revertSnapshot, setRevertSnapshot] =
    useState<UpdateResumeRequest | null>(null);

  const [isInitialized, setIsInitialized] = useState(false);

  const [isSavedSuccessfully, setIsSavedSuccessfully] = useState<
    boolean | null
  >(null);

  const [pendingAction, setPendingAction] = useState<PersistenceAction | null>(
    null,
  );

  const isPersistingRef = useRef(false);

  // Initialize the form once per editing session.
  useEffect(() => {
    if (!isReady || !resumeDetails || lastSavedRef.current !== null) {
      return;
    }

    const formData = mapResumeToRequest(resumeDetails.resume);

    reset(formData);

    lastSavedRef.current = structuredClone(formData);

    setSavedResume(resumeDetails.resume);
    setIsInitialized(true);
  }, [isReady, resumeDetails, reset, setSavedResume]);

  const persistResume = async (
    values: UpdateResumeRequest,
    action: PersistenceAction,
  ) => {
    if (isPersistingRef.current || lastSavedRef.current === null) {
      return;
    }

    isPersistingRef.current = true;

    setPendingAction(action);
    setIsSavedSuccessfully(null);

    try {
      const previousSavedVersion = structuredClone(lastSavedRef.current);

      const updatedDetails = await updateResumeMutation.mutateAsync(values);

      const updatedFormData = mapResumeToRequest(updatedDetails.resume);

      setSavedResume(updatedDetails.resume);

      lastSavedRef.current = structuredClone(updatedFormData);

      reset(updatedFormData);

      setRevertSnapshot(action === "save" ? previousSavedVersion : null);

      setIsSavedSuccessfully(true);
    } catch {
      setIsSavedSuccessfully(false);
    } finally {
      isPersistingRef.current = false;
      setPendingAction(null);
    }
  };

  const saveResume = handleSubmit(async (values) => {
    await persistResume(values, "save");
  });

  const revertLastSave = async () => {
    if (!revertSnapshot) return;

    await persistResume(structuredClone(revertSnapshot), "revert");
  };

  const discardChanges = () => {
    if (isPersistingRef.current || !lastSavedRef.current) {
      return;
    }

    reset(structuredClone(lastSavedRef.current));
  };

  const dismissSaveStatus = () => {
    setIsSavedSuccessfully(null);
  };

  return {
    saveResume,
    revertLastSave,
    discardChanges,
    dismissSaveStatus,

    isInitialized,
    isDirty,
    isSaving: pendingAction !== null,
    pendingAction,
    isSavedSuccessfully,

    canRevert: revertSnapshot !== null,
  };
};
