import { PageHeader } from '@/components/common/Display';
import ModuleList from '@/components/modules/ModuleList';
import ProjectPicker from '@/components/projects/ProjectPicker';

export default function ModulesPage() {
  return (
    <>
      <PageHeader title="Modules" description="Choose a project to manage its modules." />
      <ProjectPicker>{(projectId) => <ModuleList key={projectId} projectId={projectId} />}</ProjectPicker>
    </>
  );
}
