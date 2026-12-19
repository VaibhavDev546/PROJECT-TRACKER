import { Link } from 'react-router-dom';
import { Boxes, CheckCircle2, Clock, FolderKanban, ListTodo, PauseCircle, PlayCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { PageHeader, ProgressValue } from '@/components/common/Display';
import { Async, EmptyState, PageSkeleton } from '@/components/common/States';
import StatCard from '@/components/dashboard/StatCard';
import Charts from '@/components/dashboard/Charts';
import ProjectCard from '@/components/projects/ProjectCard';
import Timeline from '@/components/history/Timeline';
import { useAsync } from '@/hooks/useAsync';
import { dashboardService } from '@/services/dashboard.service';
import { projectService } from '@/services/project.service';
import { formatDateTime } from '@/utils/format';

const cards = [
  ['totalProjects', 'Total Projects', FolderKanban],
  ['activeProjects', 'Active Projects', PlayCircle],
  ['completedProjects', 'Completed Projects', CheckCircle2],
  ['onHoldProjects', 'On Hold Projects', PauseCircle],
  ['totalModules', 'Total Modules', Boxes],
  ['completedFeatures', 'Completed Features', ListTodo],
  ['pendingFeatures', 'Pending Features', Clock],
];

export default function DashboardPage() {
  const overview = useAsync(async (s) => (await dashboardService.overview(s)).data, []);
  const projects = useAsync(async (s) => (await projectService.list({ limit: 6 }, s)).data, []);
  const recent = useAsync(async (s) => (await dashboardService.recentProjects(5, s)).data, []);
  const activity = useAsync(async (s) => (await dashboardService.recentActivities(8, s)).data, []);

  return (
    <>
      <PageHeader title="Dashboard" description="Where your projects stand.">
        <Button asChild variant="outline"><Link to="/projects">View all projects</Link></Button>
      </PageHeader>

      <Async state={overview} skeleton={<PageSkeleton count={6} />}>
        {(stats) => (
          <>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {cards.map(([key, label, icon]) => <StatCard key={key} label={label} value={stats[key]} icon={icon} />)}
            </div>
            <Charts stats={stats} />
          </>
        )}
      </Async>

      <section className="space-y-3">
        <h2 className="text-lg font-semibold">Project progress</h2>
        <Async state={projects}>
          {(items) => (items.length
            ? <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{items.map((p) => <ProjectCard key={p.id} project={p} />)}</div>
            : <EmptyState title="No projects yet" action={<Button asChild><Link to="/projects">Create your first project</Link></Button>} />)}
        </Async>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader><CardTitle>Recent activities</CardTitle></CardHeader>
          <CardContent>
            <Async state={activity}>{(items) => <Timeline items={items} />}</Async>
          </CardContent>
        </Card>
        <Card className="self-start">
          <CardHeader><CardTitle>Recently updated</CardTitle></CardHeader>
          <CardContent>
            <Async state={recent}>
              {(items) => (items.length ? (
                <ul className="space-y-4">
                  {items.map((p) => (
                    <li key={p.id}>
                      <div className="flex justify-between gap-2 text-sm">
                        <Link to={`/projects/${p.id}`} className="truncate font-medium hover:text-primary">{p.name}</Link>
                        <span className="shrink-0 text-xs text-muted-foreground">{formatDateTime(p.updatedAt)}</span>
                      </div>
                      <ProgressValue value={p.progress} className="mt-1" />
                    </li>
                  ))}
                </ul>
              ) : <p className="text-sm text-muted-foreground">Nothing updated yet.</p>)}
            </Async>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
