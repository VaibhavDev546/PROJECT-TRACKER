import { Suspense, useCallback, useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import * as D from '@radix-ui/react-dialog';
import { sidebarCollapsedState } from '@/store/atoms';
import { PageSkeleton } from '@/components/common/States';
import { cn } from '@/utils/cn';
import Sidebar from './Sidebar';
import Header from './Header';

const titles = { projects: 'All Projects', modules: 'Modules', features: 'Features', history: 'Progress History', settings: 'Settings' };

function defaultCrumbs(pathname) {
  const section = pathname.split('/')[1];
  return [{ label: 'Home', to: '/' }, { label: titles[section] ?? 'Dashboard' }];
}

export default function AppLayout() {
  const [collapsed, setCollapsed] = useRecoilState(sidebarCollapsedState);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  // Detail pages publish their own breadcrumbs once their data has loaded.
  const [custom, setCustom] = useState(null);
  const setCrumbs = useCallback((items) => setCustom(items && { pathname: window.location.pathname, items }), []);
  const crumbs = custom?.pathname === pathname ? custom.items : defaultCrumbs(pathname);

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  return (
    <div className="min-h-screen">
      <aside className={cn('fixed inset-y-0 left-0 z-40 hidden lg:block', collapsed ? 'w-20' : 'w-64')}>
        <Sidebar collapsed={collapsed} onToggle={() => setCollapsed((v) => !v)} />
      </aside>
      <D.Root open={mobileOpen} onOpenChange={setMobileOpen}>
        <D.Portal>
          <D.Overlay className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" />
          <D.Content aria-describedby={undefined} className="fixed inset-y-0 left-0 z-50 w-64 lg:hidden">
            <D.Title className="sr-only">Navigation</D.Title>
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </D.Content>
        </D.Portal>
      </D.Root>
      <div className={cn(collapsed ? 'lg:pl-20' : 'lg:pl-64')}>
        <Header crumbs={crumbs} onMenu={() => setMobileOpen(true)} />
        <main className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
          <Suspense fallback={<PageSkeleton />}>
            <Outlet context={{ setCrumbs }} />
          </Suspense>
        </main>
      </div>
    </div>
  );
}
