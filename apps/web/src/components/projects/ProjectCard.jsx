import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { ProgressValue, StatusBadge } from '@/components/common/Display';
import { PROJECT_STATUS } from '@/utils/constants';
import { formatDate, formatDateTime } from '@/utils/format';

export default function ProjectCard({ project, actions }) {
  return (
    <Card className="flex min-w-0 flex-col gap-3 p-5">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link to={`/projects/${project.id}`} className="block truncate font-semibold hover:text-primary">{project.name}</Link>
          <div className="mt-1"><StatusBadge options={PROJECT_STATUS} value={project.status} /></div>
        </div>
        {actions}
      </div>
      <p className="line-clamp-2 break-words text-sm text-muted-foreground">{project.description}</p>
      <div className="flex flex-wrap gap-1">
        {project.technologies.map((t) => <Badge key={t} className="bg-muted">{t}</Badge>)}
      </div>
      <div className="mt-auto space-y-2">
        <ProgressValue value={project.progress} />
        <div className="flex flex-wrap justify-between gap-1 text-xs text-muted-foreground">
          <span>{project.completedModules}/{project.totalModules} modules done</span>
          <span>{project.completedFeatures}/{project.totalFeatures} features done</span>
        </div>
        <div className="flex flex-wrap justify-between gap-1 text-xs text-muted-foreground">
          <span>Target: {formatDate(project.targetDate)}</span>
          <span>Updated {formatDateTime(project.updatedAt)}</span>
        </div>
      </div>
    </Card>
  );
}
