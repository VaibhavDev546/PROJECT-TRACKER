import { Link, useNavigate, useParams } from 'react-router-dom';
import { ExternalLink, Github } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader, ProgressValue, Stat, StatusBadge } from '@/components/common/Display';
import { Async } from '@/components/common/States';
import Charts from '@/components/dashboard/Charts';
import Timeline from '@/components/history/Timeline';
import ModuleList from '@/components/modules/ModuleList';
import ProjectActions from '@/components/projects/ProjectActions';
import { useAsync } from '@/hooks/useAsync';
import { useCrumbs } from '@/hooks/useCrumbs';
import { historyService } from '@/services/history.service';
import { projectService } from '@/services/project.service';
import { PROJECT_STATUS } from '@/utils/constants';
import { formatDate } from '@/utils/format';

const external = { target: '_blank', rel: 'noopener noreferrer' };

export default function ProjectDetailsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();
  const state = useAsync(async (s) => (await projectService.get(projectId, s)).data, [projectId]);
  const activity = useAsync(async (s) => (await historyService.project(projectId, { limit: 8 }, s)).data, [projectId]);
  const refresh = () => {
    state.reload();
    activity.reload();
  };
  useCrumbs(state.data && [{ label: 'Home', to: '/' }, { label: 'All Projects', to: '/projects' }, { label: state.data.name }]);

  return (
    <Async state={state}>
      {(project) => (
        <>
          <PageHeader title={project.name}>
            <StatusBadge options={PROJECT_STATUS} value={project.status} />
            <ProjectActions project={project} onChanged={refresh} onDeleted={() => navigate('/projects', { replace: true })} />
          </PageHeader>
          <Card>
            <CardContent className="space-y-4">
              <p className="whitespace-pre-wrap break-words text-sm">{project.description}</p>
              <div className="flex flex-wrap gap-1">
                {project.technologies.map((t) => <Badge key={t} className="bg-muted">{t}</Badge>)}
              </div>
              <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
                <span>Start: {formatDate(project.startDate)}</span>
                <span>Target: {formatDate(project.targetDate)}</span>
                {project.githubUrl && <Button asChild variant="outline" size="sm"><a href={project.githubUrl} {...external}><Github /> GitHub</a></Button>}
                {project.liveUrl && <Button asChild variant="outline" size="sm"><a href={project.liveUrl} {...external}><ExternalLink /> Live site</a></Button>}
              </div>
              <ProgressValue value={project.progress} />
            </CardContent>
          </Card>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            <Stat label="Modules" value={project.totalModules} />
            <Stat label="Completed modules" value={project.completedModules} />
            <Stat label="Features" value={project.totalFeatures} />
            <Stat label="Completed features" value={project.completedFeatures} />
            <Stat label="Pending features" value={project.pendingFeatures} />
            <Stat label="In-progress features" value={project.inProgressFeatures} />
            <Stat label="Blocked features" value={project.blockedFeatures} />
            <Stat label="On-hold modules" value={project.onHoldModules} />
          </div>
          <Charts stats={project} />
          <ModuleList projectId={project.id} onChanged={refresh} />
          <Card>
            <CardHeader>
              <CardTitle>Recent activities</CardTitle>
              <Link className="text-sm text-primary hover:underline" to={`/history?project=${project.id}`}>View all</Link>
            </CardHeader>
            <CardContent><Async state={activity}>{(items) => <Timeline items={items} />}</Async></CardContent>
          </Card>
        </>
      )}
    </Async>
  );
}
