import { useState } from 'react';
import { Link } from 'react-router-dom';
import FilterSelect from '@/components/common/FilterSelect';
import { PageHeader } from '@/components/common/Display';
import { Async, EmptyState } from '@/components/common/States';
import FeatureList from '@/components/features/FeatureList';
import ProjectPicker from '@/components/projects/ProjectPicker';
import { useAsync } from '@/hooks/useAsync';
import { moduleService } from '@/services/module.service';

function ModuleFeatures({ projectId }) {
  const state = useAsync(async (s) => (await moduleService.list(projectId, s)).data, [projectId]);
  const [selected, setSelected] = useState(null);
  return (
    <Async state={state}>
      {(modules) => {
        if (!modules.length) {
          return <EmptyState title="This project has no modules" action={<Link className="text-primary hover:underline" to={`/modules?project=${projectId}`}>Add a module</Link>} />;
        }
        const id = modules.some((m) => m.id === selected) ? selected : modules[0].id;
        return (
          <div className="space-y-4">
            <FilterSelect aria-label="Module" className="w-full sm:w-72" value={id} onChange={setSelected} options={modules.map((m) => ({ value: m.id, label: m.name }))} />
            <FeatureList key={id} moduleId={id} />
          </div>
        );
      }}
    </Async>
  );
}

export default function FeaturesPage() {
  return (
    <>
      <PageHeader title="Features" description="Choose a project and module." />
      <ProjectPicker>{(projectId) => <ModuleFeatures key={projectId} projectId={projectId} />}</ProjectPicker>
    </>
  );
}
