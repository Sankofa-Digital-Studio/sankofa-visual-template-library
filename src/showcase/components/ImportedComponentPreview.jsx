import React, { useState } from 'react';
import {
  Button,
  Card,
  FeatureCard,
  SiteFooter,
  CommandPalette,
  ActionFeedback,
  CommerceRouteHero,
  ProductDetail,
  ApprovedImage,
  ExpandableSection,
  TopicBrowser,
  SingleOpenAccordion,
  LearnerProgressRibbon,
  DataTableShell,
  StatusBadge,
  WorkflowStepper,
  ExportMenu,
  InlineFeedback,
  DeliveryProcessFlow,
  CapabilityGrid,
  PrinciplesMatrix,
  DirectContactPanel,
  CoverageProgressCard,
  CourseworkMarksPlanner,
  DiagnosticAssessmentCard,
  RepairStudioCard,
  WorkspaceActionStrip,
  OperationalMetricStrip,
  InteractiveStatCard,
  WorkflowCards,
  WorkflowSystemMap,
  CapabilityDisclosure,
  FilterToolbar,
  GroupedTabNav,
  ProgressBar,
  Sparkline,
} from '../../library/components';

const products = [{ id: 'one', name: 'Sunflower Creamed Honey', category: 'Commerce', price: 'R120', description: 'A reusable product detail example.', stock: 4 }];

export default function ImportedComponentPreview({ componentId }) {
  const [selectedLesson, setSelectedLesson] = useState("");
  const [openItemId, setOpenItemId] = useState('one');
  const [activeNavTab, setActiveNavTab] = useState('overview');
  const [filterState, setFilterState] = useState({ search: '', selectedFilter: '' });
  const [feedback, setFeedback] = useState({ tone: 'success', message: 'Preview state is ready.' });
  const [buttonLoading, setButtonLoading] = useState(false);
  const triggerLoading = () => {
    setButtonLoading(true);
    setFeedback({ tone: 'loading', message: 'Processing the configured action…' });
    setTimeout(() => {
      setButtonLoading(false);
      setFeedback({ tone: 'success', message: 'Action completed.' });
    }, 700);
  };

  switch (componentId) {
    case 'button':
      return (
        <div className="flex flex-wrap gap-3">
          <Button onClick={triggerLoading} loading={buttonLoading}>Primary action</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="ghost">Ghost</Button>
          <ActionFeedback state={feedback} />
        </div>
      );
    case 'card':
      return <Card eyebrow="Foundation" title="Configurable card" footer={<Button size="sm">Card action</Button>}>Pass children, tone, title, eyebrow, and footer content as parameters.</Card>;
    case 'feature-card':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <FeatureCard badge="Reusable" title="Feature card" description="A compact value proposition with optional icon and custom surface classes." />
          <FeatureCard badge="Responsive" title="Tailwind tokens" description="The component adapts to the library’s mobile-first layout system." />
        </div>
      );
    case 'site-footer':
      return <SiteFooter brand="Preview project" groups={[{ label: 'Explore', links: [{ label: 'Home', href: '#' }, { label: 'Components', href: '#' }] }]} legalLinks={[{ label: 'Privacy', href: '#' }, { label: 'Terms', href: '#' }]} />;
    case 'command-palette':
      return (
        <div className="space-y-4">
          <p className="text-sm text-slate-400">Press Ctrl/⌘ + K to open the configurable command palette.</p>
          <CommandPalette triggerLabel="Open commands" items={[{ label: 'Open dashboard', href: '#' }, { label: 'View settings', href: '#' }, { label: 'Review reports', href: '#' }]} />
        </div>
      );
    case 'action-feedback':
      return (
        <div className="space-y-3">
          <ActionFeedback state={feedback} />
          <div className="flex flex-wrap gap-2">
            <Button size="sm" onClick={() => setFeedback({ tone: 'success', message: 'Saved successfully.' })}>Success</Button>
            <Button size="sm" variant="secondary" onClick={() => setFeedback({ tone: 'blocked', message: 'This action is blocked.' })}>Blocked</Button>
            <Button size="sm" variant="ghost" onClick={() => setFeedback({ tone: 'error', message: 'Something went wrong.' })}>Error</Button>
          </div>
        </div>
      );
    case 'commerce-route-hero':
      return <CommerceRouteHero pageLabel="Products" eyebrow="Curated commerce" title="A clearer route to the right product." description="Responsive route hero with proof points, actions, and a configurable visual slot." primaryAction={{ label: 'Browse products', href: '#' }} secondaryAction={{ label: 'Learn more', href: '#' }} proofPoints={['Responsive', 'Accessible', 'Configurable']} visualTitle="Visual slot" />;
    case 'product-detail':
      return <ProductDetail product={products[0]} onAddToCart={async () => setFeedback({ tone: 'success', message: 'Product added to cart.' })} />;
    case 'approved-image':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          <ApprovedImage src="/sankofa-digital-hero.webp" alt="Sankofa Digital emblem" className="h-48 w-full rounded-2xl object-cover" />
          <ApprovedImage src="/missing-image.jpg" alt="Fallback example" className="h-48 w-full" />
        </div>
      );
    case 'expandable-section':
      return <ExpandableSection title="Expandable content" description="Native disclosure with a configurable initial state." defaultOpen>Children render only while the section is open.</ExpandableSection>;
    case 'topic-browser':
      return <><TopicBrowser groups={[{id:'digital',label:'Digital skills',items:['Typing','Shortcuts','Documents','Spreadsheets','Presentations'].map(title => ({id:title,title,description:'Open lesson'}))},{id:'office',label:'Office skills',items:[{id:'files',title:'Filing'}]}]} onSelect={item => setSelectedLesson(item.title)} /><p role="status">{selectedLesson && "Selected lesson: " + selectedLesson}</p></>;
    case 'single-open-accordion':
      return <SingleOpenAccordion openItemId={openItemId} onOpenItemChange={setOpenItemId} items={[{ id: 'one', label: 'First item', content: 'Only one panel is open at a time.' }, { id: 'two', label: 'Second item', content: 'Controlled state makes this easy to integrate with external routing or analytics.' }]} />;
    case 'learner-progress-ribbon':
      return <LearnerProgressRibbon items={[{ label: 'Start', state: 'completed' }, { label: 'Practice', state: 'active' }, { label: 'Review', state: 'pending' }, { label: 'Complete', state: 'pending' }]} />;
    case 'status-badge':
      return (
        <div className="flex flex-wrap gap-3">
          <StatusBadge status="success" />
          <StatusBadge status="in progress" tone="info" />
          <StatusBadge status="Needs review" tone="warning" />
          <StatusBadge status="Blocked" />
        </div>
      );
    case 'data-table-shell':
      return <DataTableShell columns={[{ key: 'name', label: 'Name' }, { key: 'state', label: 'State' }, { key: 'owner', label: 'Owner' }]} rows={[{ id: 1, name: 'Registration', state: 'Ready', owner: 'Amina' }, { id: 2, name: 'Review queue', state: 'In progress', owner: 'Thabo' }]} />;
    case 'workflow-stepper':
      return <WorkflowStepper current={1} steps={[{ label: 'Discover', description: 'Define the need' }, { label: 'Build', description: 'Compose the surface' }, { label: 'Ship', description: 'Verify and release' }]} />;
    case 'export-menu':
      return <ExportMenu onExport={(format) => setFeedback({ tone: 'success', message: `${format} export requested.` })} />;
    case 'inline-feedback':
      return (
        <div className="space-y-3">
          <InlineFeedback tone="success" title="Changes saved" message="This persistent status can remain beside the action that caused it." />
          <InlineFeedback tone="warning" title="Review needed" message="Use an inline message when the user needs context before continuing." />
        </div>
      );
    case 'toast-notification-system':
      return (
        <div className="space-y-3">
          <ActionFeedback state={feedback} />
          <Button size="sm" onClick={() => setFeedback({ tone: 'success', message: 'A bounded toast was queued.' })}>Trigger notification</Button>
        </div>
      );

    // Newly added previews
    case 'delivery-process-flow':
      return <DeliveryProcessFlow />;
    case 'capability-grid':
      return <CapabilityGrid />;
    case 'principles-matrix':
      return <PrinciplesMatrix />;
    case 'direct-contact-panel':
      return <DirectContactPanel />;
    case 'coverage-progress-card':
      return <CoverageProgressCard />;
    case 'coursework-marks-planner':
      return <CourseworkMarksPlanner />;
    case 'diagnostic-assessment-card':
      return <DiagnosticAssessmentCard onComplete={(res) => setFeedback({ tone: res.isCorrect ? 'success' : 'warning', message: res.isCorrect ? 'Diagnostic check passed!' : 'Concept review recommended.' })} />;
    case 'repair-studio-card':
      return <RepairStudioCard onSaveCorrection={() => setFeedback({ tone: 'success', message: 'Repair correction recorded.' })} />;
    case 'workspace-action-strip':
      return <WorkspaceActionStrip onAction={() => setFeedback({ tone: 'success', message: 'Supervisor sign-off initiated.' })} />;
    case 'operational-metric-strip':
      return <OperationalMetricStrip />;
    case 'interactive-stat-card':
      return (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <InteractiveStatCard title="Active Fleet Assets" value="48 / 50" subtext="2 in maintenance" badge="96% Operational" tone="accent" onClick={() => setFeedback({ tone: 'info', message: 'Drilldown into Active Fleet Assets' })} />
          <InteractiveStatCard title="Daily Attendance" value="98.5%" subtext="1 unexcused absence" badge="Target Met" tone="success" onClick={() => setFeedback({ tone: 'info', message: 'Drilldown into Attendance' })} />
          <InteractiveStatCard title="Pending Approvals" value="3" subtext="Requires supervisor review" badge="Action Required" tone="warning" onClick={() => setFeedback({ tone: 'warning', message: 'Opening pending approvals queue' })} />
        </div>
      );
    case 'workflow-cards':
      return <WorkflowCards showStepNumbers />;
    case 'workflow-system-map':
      return <WorkflowSystemMap onAction={(stage) => setFeedback({ tone: 'info', message: `Selected ${stage.tabLabel} stage` })} />;
    case 'capability-disclosure':
      return <CapabilityDisclosure defaultOpen onNavigate={(item) => setFeedback({ tone: 'info', message: `Navigate to ${item.title}` })} />;
    case 'filter-toolbar':
      return (
        <div className="space-y-3">
          <FilterToolbar
            search={filterState.search}
            selectedFilter={filterState.selectedFilter}
            filterOptions={[{ label: 'Ready', value: 'ready' }, { label: 'In progress', value: 'in-progress' }, { label: 'Blocked', value: 'blocked' }]}
            onFilterChange={setFilterState}
            resultCount={filterState.search || filterState.selectedFilter ? 1 : 4}
          />
          <ActionFeedback state={{ tone: 'info', message: `Filter: "${filterState.search || 'all'}" · Status: ${filterState.selectedFilter || 'all'}` }} />
        </div>
      );
    case 'grouped-tab-nav':
      return (
        <div className="space-y-3">
          <GroupedTabNav
            activeId={activeNavTab}
            onSelect={setActiveNavTab}
            tabs={[
              { id: 'overview', label: 'Overview', group: 'Workspace' },
              { id: 'timesheets', label: 'Timesheets', group: 'Operations' },
              { id: 'assets', label: 'Assets', group: 'Operations' },
              { id: 'audit', label: 'Audit Log', group: 'Governance' },
            ]}
          />
          <ActionFeedback state={{ tone: 'success', message: `Active section: ${activeNavTab}` }} />
        </div>
      );
    case 'progress-bar':
      return (
        <div className="space-y-4">
          <ProgressBar label="Sync completion" value={76} max={100} tone="primary" showPercent size="md" />
          <ProgressBar label="Verification coverage" value={100} max={100} tone="success" showPercent size="sm" />
          <ProgressBar label="Queue threshold" value={28} max={100} tone="warning" showPercent size="xs" />
        </div>
      );
    case 'sparkline':
      return (
        <div className="flex flex-wrap items-center gap-6 rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-400">Throughput (7d)</span>
            <Sparkline values={[14, 18, 16, 23, 27, 25, 34]} label="Weekly throughput trend" />
          </div>
          <div className="space-y-1">
            <span className="block text-xs font-semibold text-slate-400">Stability</span>
            <Sparkline values={[92, 94, 91, 95, 97, 96, 99]} color="#34d399" label="System stability trend" />
          </div>
        </div>
      );

    default:
      return null;
  }
}
