import { useSearchParams } from 'react-router-dom';
import FilterSelect from '@/components/common/FilterSelect';
import { Async, EmptyState } from '@/components/common/States';
import { useAsync } from '@/hooks/useAsync';
import { projectService } from '@/services/project.service';

/** Picks a project (kept in ?project=) and renders children(projectId). */
export default function ProjectPicker({ children }) {
  const [params, setParams] = useSearchParams();
  const state = useAsync((signal) => projectService.all(signal), []);
  return (
    <Async state={state}>
      {(projects) => {
        if (!projects.length) return <EmptyState title="No projects yet" description="Create a project on the All Projects page first." />;
        const id = projects.some((p) => p.id === params.get('project')) ? params.get('project') : projects[0].id;
        return (
          <div className="space-y-4">
            <FilterSelect aria-label="Project" className="w-full sm:w-72" value={id}
              onChange={(value) => setParams({ project: value }, { replace: true })}
              options={projects.map((p) => ({ value: p.id, label: p.name }))} />
            {children(id)}
          </div>
        );
      }}
    </Async>
  );
}
