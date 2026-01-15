export function ModuleGrid({ modules, progress, onSelect }) {
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {modules.map((module) => (
        <ModuleCard
          key={module.id}
          module={module}
          progress={progress[module.id]}
          onClick={() => onSelect(module)}
        />
      ))}
    </div>
  );
}
