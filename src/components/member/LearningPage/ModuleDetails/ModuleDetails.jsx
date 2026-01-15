export function ModuleDetails({ module, progress, actions, onBack }) {
  return (
    <>
      <BackButton onClick={onBack} />
      <ModuleHeader module={module} progress={progress} />
      <VideoList
        module={module}
        progress={progress}
        onToggle={actions.toggleVideoComplete}
      />
      <DocumentList
        module={module}
        progress={progress}
        onToggle={actions.toggleDocumentComplete}
      />
      <ModuleSidebar module={module} progress={progress} />
    </>
  );
}
