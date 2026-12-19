import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/common/Display';
import { EmptyState } from '@/components/common/States';
import { ACTIONS } from '@/utils/constants';
import { formatDateTime } from '@/utils/format';

export default function Timeline({ items, emptyTitle = 'No activity yet' }) {
  if (!items.length) return <EmptyState title={emptyTitle} />;
  return (
    <ol className="ml-2 space-y-5 border-l">
      {items.map((item) => (
        <li key={item.id} className="relative pl-5">
          <span className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-primary ring-4 ring-white" />
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge options={ACTIONS} value={item.action} />
            <time dateTime={item.createdAt} className="text-xs text-muted-foreground">{formatDateTime(item.createdAt)}</time>
          </div>
          <p className="mt-1 break-words text-sm">{item.description}</p>
          <p className="mt-0.5 flex flex-wrap gap-x-3 text-xs text-muted-foreground">
            {item.project && <Link className="hover:text-primary" to={`/projects/${item.project.id}`}>Project: {item.project.name}</Link>}
            {item.module && <Link className="hover:text-primary" to={`/modules/${item.module.id}`}>Module: {item.module.name}</Link>}
            {item.feature && <span>Feature: {item.feature.name}</span>}
          </p>
        </li>
      ))}
    </ol>
  );
}
