import {Link,NavLink,Outlet} from 'react-router-dom';
import {useOwnerLayoutData} from '@/hooks/useOwnerLayoutData';
import UserMenu from '@/components/UserMenu';
import ApperIcon from '@/components/ApperIcon';
import {APP_CONFIG} from '@/config/app.config';
import {ErrorBoundary} from '@/components/ui/error-boundary';
import './owner-responsive.css';

export default function OwnerLayout() {
  const {user,logout,homeRoute,navItems,navGroups,initials,displayName,counts} = useOwnerLayoutData();
  const groups = navGroups.length ? navGroups : [{label:null,items:navItems}];
  return <div className="responsive-workspace min-h-screen bg-background text-foreground md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
    <aside className="hidden border-r border-border bg-sidebar md:flex md:flex-col">
      <Link to={homeRoute} className="flex h-20 items-center gap-3 border-b border-sidebar-border px-5 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground"><ApperIcon name={APP_CONFIG.icon} size={20}/></span>
        <span className="min-w-0"><span className="block truncate font-heading text-xl">{APP_CONFIG.name}</span><span className="text-xs text-muted-foreground">Analyst workspace</span></span>
      </Link>
      <nav aria-label="Workspace" className="flex-1 space-y-6 p-4">{groups.map((g,i)=><div key={g.label??`group-${i}`}>
        {g.label&&<p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-[.16em] text-muted-foreground">{g.label}</p>}
        <ul className="space-y-1">{g.items.map(item=><li key={item.to}><NavLink to={item.to} className={({isActive})=>`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring ${isActive?'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary hover:text-sidebar-primary-foreground':'text-sidebar-foreground'}`}>
          <ApperIcon name={item.icon} size={17}/><span className="min-w-0 truncate">{item.label}</span>{counts[item.to]!=null&&<span className="ml-auto shrink-0 rounded-full bg-sidebar-accent px-2 py-0.5 text-xs text-sidebar-accent-foreground">{counts[item.to]}</span>}
        </NavLink></li>)}</ul>
      </div>)}</nav>
      <div className="border-t border-sidebar-border p-3"><UserMenu user={user} initials={initials} displayName={displayName} logout={logout}/></div>
    </aside>
    <div className="min-w-0">
      <header className="sticky top-0 z-[45] border-b border-border bg-background/95 md:hidden">
        <div className="flex h-[3.75rem] min-w-0 items-center justify-between gap-3 px-4">
          <Link to={homeRoute} className="min-w-0 truncate font-heading text-lg transition-colors duration-(--transition-fast) hover:text-primary active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{APP_CONFIG.name}</Link>
          <div className="mobile-user-menu w-10 shrink-0 sm:w-52"><UserMenu user={user} initials={initials} displayName={displayName} logout={logout}/></div>
        </div>
        <nav aria-label="Mobile workspace" className="overflow-x-auto px-4 py-2">
          <ul className="flex w-max min-w-full gap-2">{groups.flatMap(g=>g.items).map(item=><li key={item.to} className="shrink-0">
            <NavLink to={item.to} className={({isActive})=>`flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-(--transition-fast) active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${isActive?'bg-primary text-primary-foreground hover:bg-primary/90':'text-foreground hover:bg-accent hover:text-accent-foreground'}`}>
              <ApperIcon name={item.icon} size={16}/>{item.label}
              {counts[item.to]!=null&&<span className="text-xs tabular-nums">{counts[item.to]}</span>}
            </NavLink>
          </li>)}</ul>
        </nav>
      </header>
      <main className="min-w-0"><ErrorBoundary><Outlet/></ErrorBoundary></main>
    </div>
  </div>;
}
