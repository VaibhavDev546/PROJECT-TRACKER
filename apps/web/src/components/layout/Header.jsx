import { Fragment, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, LogOut, Menu, Search, Settings, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { useLogout } from '@/hooks/useLogout';
import { useRecoilValue } from 'recoil';
import { authState } from '@/store/atoms';

export default function Header({ crumbs, onMenu }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const logout = useLogout();
  const { user } = useRecoilValue(authState);
  const title = crumbs.at(-1).label;

  function search(e) {
    e.preventDefault();
    navigate(query.trim() ? `/projects?search=${encodeURIComponent(query.trim())}` : '/projects');
    setQuery('');
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-white px-4 md:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenu} aria-label="Open menu"><Menu /></Button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{title}</p>
        <nav aria-label="Breadcrumb" className="hidden items-center gap-1 text-xs text-muted-foreground sm:flex">
          {crumbs.map((crumb, i) => (
            <Fragment key={i}>
              {i > 0 && <ChevronRight className="size-3 shrink-0" />}
              {crumb.to && i < crumbs.length - 1
                ? <Link to={crumb.to} className="truncate hover:text-foreground">{crumb.label}</Link>
                : <span className="truncate">{crumb.label}</span>}
            </Fragment>
          ))}
        </nav>
      </div>
      <form onSubmit={search} role="search" className="relative w-36 sm:w-64">
        <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
        <Input className="pl-9" placeholder="Search projects…" aria-label="Search projects" maxLength={150} value={query} onChange={(e) => setQuery(e.target.value)} />
      </form>
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon" className="rounded-full" aria-label="Account menu"><User /></Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuLabel>{user?.email}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem onSelect={() => navigate('/settings')}><Settings /> Settings</DropdownMenuItem>
          <DropdownMenuItem onSelect={logout}><LogOut /> Log out</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
