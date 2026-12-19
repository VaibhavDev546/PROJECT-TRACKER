import { Link, NavLink } from 'react-router-dom';
import { useRecoilValue } from 'recoil';
import { Boxes, CheckSquare, FolderKanban, History, LayoutDashboard, ListChecks, PanelLeftClose, PanelLeftOpen, Settings } from 'lucide-react';
import { authState } from '@/store/atoms';
import { cn } from '@/utils/cn';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'All Projects', icon: FolderKanban },
  { to: '/modules', label: 'Modules', icon: Boxes },
  { to: '/features', label: 'Features', icon: ListChecks },
  { to: '/history', label: 'Progress History', icon: History },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ collapsed = false, onToggle, onNavigate }) {
  const { user } = useRecoilValue(authState);
  return (
    <div className="flex h-full flex-col border-r bg-white">
      <Link to="/" onClick={onNavigate} className={cn('flex h-16 items-center gap-2 border-b px-4 font-semibold', collapsed && 'justify-center px-0')}>
        <span className="rounded-lg bg-primary p-1.5 text-white"><CheckSquare className="size-5" /></span>
        {!collapsed && 'Project Tracker'}
      </Link>
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            onClick={onNavigate}
            title={collapsed ? label : undefined}
            aria-label={label}
            className={({ isActive }) => cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium',
              isActive ? 'bg-primary/10 text-primary' : 'text-muted-foreground hover:bg-muted hover:text-foreground',
              collapsed && 'justify-center px-0',
            )}
          >
            <Icon className="size-5 shrink-0" />
            {!collapsed && label}
          </NavLink>
        ))}
      </nav>
      {onToggle && (
        <button type="button" onClick={onToggle} aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          className={cn('flex items-center gap-3 px-6 py-3 text-sm text-muted-foreground hover:bg-muted', collapsed && 'justify-center px-0')}>
          {collapsed ? <PanelLeftOpen className="size-5" /> : <><PanelLeftClose className="size-5" /> Collapse</>}
        </button>
      )}
      <Link to="/settings" onClick={onNavigate} className={cn('flex items-center gap-3 border-t p-4 hover:bg-muted', collapsed && 'justify-center px-0')}>
        <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
          {user?.name?.[0]?.toUpperCase()}
        </span>
        {!collapsed && (
          <span className="min-w-0 text-sm">
            <span className="block truncate font-medium">{user?.name}</span>
            <span className="block truncate text-xs text-muted-foreground">{user?.email}</span>
          </span>
        )}
      </Link>
    </div>
  );
}
