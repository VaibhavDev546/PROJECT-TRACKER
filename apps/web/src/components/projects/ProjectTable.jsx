import { Link } from 'react-router-dom';
import { Card } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ProgressValue, StatusBadge } from '@/components/common/Display';
import { PROJECT_STATUS } from '@/utils/constants';
import { formatDate } from '@/utils/format';
import ProjectActions from './ProjectActions';

export default function ProjectTable({ projects, onChanged }) {
  return (
    <Card>
      <Table>
        <TableHeader>
          <tr>
            {['Project', 'Status', 'Progress', 'Modules', 'Features', 'Target', 'Updated'].map((h) => <TableHead key={h}>{h}</TableHead>)}
            <TableHead><span className="sr-only">Actions</span></TableHead>
          </tr>
        </TableHeader>
        <TableBody>
          {projects.map((p) => (
            <TableRow key={p.id}>
              <TableCell className="min-w-[14rem] max-w-xs">
                <Link to={`/projects/${p.id}`} className="font-medium hover:text-primary">{p.name}</Link>
                <p className="truncate text-xs text-muted-foreground">{p.description}</p>
                <p className="truncate text-xs text-muted-foreground">{p.technologies.join(', ')}</p>
              </TableCell>
              <TableCell><StatusBadge options={PROJECT_STATUS} value={p.status} /></TableCell>
              <TableCell className="min-w-[10rem]"><ProgressValue value={p.progress} /></TableCell>
              <TableCell>{p.totalModules}</TableCell>
              <TableCell>{p.completedFeatures}/{p.totalFeatures}</TableCell>
              <TableCell className="whitespace-nowrap">{formatDate(p.targetDate)}</TableCell>
              <TableCell className="whitespace-nowrap">{formatDate(p.updatedAt)}</TableCell>
              <TableCell><ProjectActions project={p} onChanged={onChanged} /></TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
