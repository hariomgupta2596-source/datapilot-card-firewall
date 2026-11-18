import {useState} from 'react';
import {Link,NavLink,Outlet,useLocation} from 'react-router-dom';
import {useOwnerLayoutData} from '@/hooks/useOwnerLayoutData';
import UserMenu from '@/components/UserMenu';
import ApperIcon from '@/components/ApperIcon';
import {APP_CONFIG} from '@/config/app.config';
import {ErrorBoundary} from '@/components/ui/error-boundary';
import {Button} from '@/components/ui/button';
import {Sheet,SheetContent,SheetHeader,SheetTitle,SheetDescription,SheetTrigger} from '@/components/ui/sheet';
import {Tooltip,TooltipContent,TooltipTrigger} from '@/components/ui/tooltip';
import WorkspaceHome from '@/pages/WorkspaceHome';
import './owner-responsive.css';

export default function OwnerLayout() {
  const {user,logout,navItems,navGroups,initials,displayName,counts} = useOwnerLayoutData();
  const {pathname} = useLocation();
  const homeRoute = '/home';
  const [menuOpen,setMenuOpen] = useState(false);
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
    <div className="flex min-h-screen min-w-0 flex-col">
      <header className="sticky top-0 z-[45] border-b border-border bg-background/95 md:hidden">
        <div className="flex h-[3.75rem] min-w-0 items-center justify-between gap-3 px-4">
          <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
            <Tooltip>
              <TooltipTrigger asChild>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-11 w-11 shrink-0 transition-colors duration-(--transition-fast) active:scale-[0.98]" aria-label="Open navigation menu"><ApperIcon name="Menu" size={22}/></Button>
                </SheetTrigger>
              </TooltipTrigger>
              <TooltipContent>Open navigation menu</TooltipContent>
            </Tooltip>
            <SheetContent side="left" className="flex flex-col bg-sidebar text-sidebar-foreground">
              <SheetHeader className="shrink-0 border-b border-sidebar-border p-4">
                <SheetTitle className="font-heading">{APP_CONFIG.name}</SheetTitle>
                <SheetDescription>Analyst workspace</SheetDescription>
              </SheetHeader>
              <div className="flex-1 overflow-y-auto p-4">
                <nav aria-label="Mobile workspace" className="space-y-6">{groups.map((g,i)=><div key={g.label??`mobile-group-${i}`}>
                  {g.label&&<p className="mb-2 px-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{g.label}</p>}
                  <ul className="space-y-1">{g.items.map(item=><li key={item.to}>
                    <NavLink to={item.to} onClick={()=>setMenuOpen(false)} className={({isActive})=>`flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors duration-(--transition-fast) active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring ${isActive?'bg-sidebar-primary text-sidebar-primary-foreground hover:bg-sidebar-primary/90':'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'}`}>
                      <ApperIcon name={item.icon} size={17}/><span className="min-w-0 flex-1 truncate">{item.label}</span>
                      {counts[item.to]!=null&&<span className="shrink-0 text-xs tabular-nums">{counts[item.to]}</span>}
                    </NavLink>
                  </li>)}</ul>
                </div>)}</nav>
              </div>
            </SheetContent>
          </Sheet>
          <Link to={homeRoute} className="min-w-0 truncate font-heading text-lg transition-colors duration-(--transition-fast) hover:text-primary active:brightness-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">{APP_CONFIG.name}</Link>
          <div className="mobile-user-menu w-10 shrink-0 sm:w-52"><UserMenu user={user} initials={initials} displayName={displayName} logout={logout}/></div>
        </div>

      </header>
      <main className="min-w-0 flex-1"><ErrorBoundary>{pathname==='/'?<WorkspaceHome/>:<Outlet/>}</ErrorBoundary></main>
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-[1500px] space-y-6 px-5 py-6 md:px-8">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-primary">
                <ApperIcon name={APP_CONFIG.icon} size={20}/>
                <span className="break-words text-base font-heading font-semibold text-foreground">{APP_CONFIG.name}</span>
              </div>
              <p className="max-w-md break-words text-sm leading-relaxed text-muted-foreground">{APP_CONFIG.tagline}</p>
            </div>
            <nav aria-label="Footer navigation" className="min-w-0 space-y-2">
              <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Explore the workspace</p>
              <ul className="flex flex-wrap gap-x-5 gap-y-1">
                {navItems.map(item=><li key={item.to}><Link to={item.to} className="inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground transition-colors duration-(--transition-fast) hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:brightness-95">{item.label}</Link></li>)}
                <li><Link to="/home#about" className="inline-flex min-h-11 items-center rounded-sm text-sm text-muted-foreground transition-colors duration-(--transition-fast) hover:text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:brightness-95">About</Link></li>
              </ul>
            </nav>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-sm text-muted-foreground">
            <p className="break-words">© {new Date().getFullYear()} {APP_CONFIG.name}</p>
            <p>Analyst workspace</p>
          </div>
        </div>
      </footer>
    </div>
  </div>;
}
