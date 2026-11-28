import {
  createContext,
  useContext,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
  useEffect,
} from "react";

type ResumeEditorInteractionContextValue = {
  activeEditorId: string | null;
  openEditor: (editorId: string) => void;
  toggleEditor: (editorId: string) => void;
  closeEditor: () => void;
};

const ResumeEditorInteractionContext =
  createContext<ResumeEditorInteractionContextValue | null>(null);

type ResumeEditorInteractionProviderProps = {
  children: ReactNode;
};

export const ResumeEditorInteractionProvider = ({
  children,
}: ResumeEditorInteractionProviderProps) => {
  const [activeEditorId, setActiveEditorId] = useState<string | null>(null);

  const openEditor = useCallback((editorId: string) => {
    setActiveEditorId(editorId);
  }, []);

  const toggleEditor = useCallback((editorId: string) => {
    setActiveEditorId((current) => (current === editorId ? null : editorId));
  }, []);

  const closeEditor = useCallback(() => {
    setActiveEditorId(null);
  }, []);

  useEffect(() => {
    if (!activeEditorId) return;

    const handleClickOutside = (event: PointerEvent) => {
      const activeEditor = document.querySelector(
        '[data-resume-editor-active="true"]',
      );

      if (!(event.target instanceof Node)) return;

      if (!activeEditor?.contains(event.target)) {
        closeEditor();
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [activeEditorId, closeEditor]);

  const value = useMemo(
    () => ({
      activeEditorId,
      openEditor,
      toggleEditor,
      closeEditor,
    }),
    [activeEditorId, openEditor, toggleEditor, closeEditor],
  );

  return (
    <ResumeEditorInteractionContext.Provider value={value}>
      {children}
    </ResumeEditorInteractionContext.Provider>
  );
};

export const useResumeEditorInteraction = () => {
  const context = useContext(ResumeEditorInteractionContext);

  if (!context) {
    throw new Error(
      "useResumeEditorInteraction must be used within ResumeEditorInteractionProvider",
    );
  }

  return context;
};
