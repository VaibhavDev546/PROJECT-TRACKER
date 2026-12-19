import { useRecoilState, useRecoilValue } from 'recoil';
import { LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import FilterSelect from '@/components/common/FilterSelect';
import { PageHeader } from '@/components/common/Display';
import { useLogout } from '@/hooks/useLogout';
import { authState, projectViewState, sidebarCollapsedState } from '@/store/atoms';
import { formatDateTime } from '@/utils/format';

export default function SettingsPage() {
  const { user } = useRecoilValue(authState);
  const [view, setView] = useRecoilState(projectViewState);
  const [collapsed, setCollapsed] = useRecoilState(sidebarCollapsedState);
  const logout = useLogout();

  return (
    <>
      <PageHeader title="Settings" />
      <Card className="max-w-2xl">
        <CardHeader><CardTitle>Profile</CardTitle></CardHeader>
        <CardContent>
          <dl className="grid gap-3 text-sm sm:grid-cols-[8rem_1fr]">
            <dt className="text-muted-foreground">Name</dt><dd>{user.name}</dd>
            <dt className="text-muted-foreground">Email</dt><dd className="break-all">{user.email}</dd>
            <dt className="text-muted-foreground">Member since</dt><dd>{formatDateTime(user.createdAt)}</dd>
          </dl>
        </CardContent>
      </Card>
      <Card className="max-w-2xl">
        <CardHeader><CardTitle>Preferences</CardTitle></CardHeader>
        <CardContent className="space-y-3 text-sm">
          <div className="flex items-center justify-between gap-3">
            <span>Default project view</span>
            <FilterSelect aria-label="Default project view" value={view} onChange={setView} options={[{ value: 'grid', label: 'Grid' }, { value: 'list', label: 'List' }]} />
          </div>
          <div className="flex items-center justify-between gap-3">
            <span>Sidebar (large screens)</span>
            <FilterSelect aria-label="Sidebar" value={collapsed ? 'collapsed' : 'expanded'} onChange={(v) => setCollapsed(v === 'collapsed')}
              options={[{ value: 'expanded', label: 'Expanded' }, { value: 'collapsed', label: 'Collapsed' }]} />
          </div>
        </CardContent>
      </Card>
      <Button variant="outline" onClick={logout}><LogOut /> Log out</Button>
    </>
  );
}
