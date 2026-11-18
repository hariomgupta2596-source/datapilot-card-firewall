import { Link } from 'react-router-dom';
import ApperIcon from '@/components/ApperIcon';
import { APP_CONFIG } from '@/config/app.config';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const route = { path: '/home', layout: 'owner', access: 'authenticated' };
export const nav = { icon: 'House', label: 'Home', section: 'Workspace', order: 0 };

const destinations = [
  { to: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard', description: 'Explore your workspace overview and recent datasets.' },
  { to: '/analyze', label: 'Analyze', icon: 'Sparkles', description: 'Turn your data and questions into explainable answers.' },
  { to: '/datasets', label: 'Datasets', icon: 'Database', description: 'Manage your datasets and prepare for your next analysis.' },
  { to: '/reports', label: 'Reports', icon: 'FileText', description: 'Open your reports and review your findings.' },
];

export default function WorkspaceHome() {
  return (
    <div className="mx-auto max-w-[1500px] space-y-6 p-5 md:p-8">
      <Card className="overflow-hidden border-border bg-card shadow-md">
        <CardContent className="space-y-5 p-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ApperIcon name={APP_CONFIG.icon} size={26} />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">Analyst workspace</p>
            <h1 className="text-2xl font-heading font-semibold tracking-tight">Welcome to {APP_CONFIG.name}</h1>
            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">{APP_CONFIG.tagline}. Choose where to begin, or start an analysis to turn your next question into insight.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild className="min-h-11 transition-transform duration-(--transition-fast) active:scale-[0.98] motion-reduce:transform-none">
              <Link to="/analyze"><ApperIcon name="Sparkles" size={17} />Start an analysis</Link>
            </Button>
            <Button asChild variant="outline" className="min-h-11 transition-transform duration-(--transition-fast) active:scale-[0.98] motion-reduce:transform-none">
              <Link to="/dashboard">Open Dashboard<ApperIcon name="ArrowRight" size={17} /></Link>
            </Button>
          </div>
        </CardContent>
      </Card>

      <section aria-labelledby="workspace-destinations" className="space-y-4">
        <div className="space-y-1">
          <h2 id="workspace-destinations" className="text-base font-heading font-semibold">Where would you like to go?</h2>
          <p className="text-sm text-muted-foreground">Everything you need for your next data decision.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {destinations.map(destination => (
            <Link key={destination.to} to={destination.to} className="group min-w-0 rounded-xl transition-all duration-(--transition-fast) hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] motion-reduce:transform-none motion-reduce:transition-none">
              <Card className="h-full border-border bg-card shadow-sm transition-colors duration-(--transition-fast) group-hover:border-primary/40 group-hover:bg-accent/10">
                <CardContent className="flex h-full flex-col space-y-4 p-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-secondary text-secondary-foreground"><ApperIcon name={destination.icon} size={22} /></div>
                  <div className="min-w-0 flex-1 space-y-2">
                    <h3 className="text-sm font-medium">{destination.label}</h3>
                    <p className="break-words text-sm leading-relaxed text-muted-foreground">{destination.description}</p>
                  </div>
                  <span className="flex flex-wrap items-center gap-2 text-sm font-medium text-primary">Open {destination.label}<ApperIcon name="ArrowRight" size={16} /></span>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}