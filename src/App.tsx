import { useMemo, useState } from 'react';
import { FilterBar } from './components/FilterBar';
import { JobDetail } from './components/JobDetail';
import { JobList, type Row } from './components/JobList';
import { PrototypeLabel, Sidebar, TopBar } from './components/Shell';
import { jobs, student } from './data';
import { evaluate } from './eligibility';

export default function App() {
  const [qualifyOnly, setQualifyOnly] = useState(false);
  const [showHidden, setShowHidden] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedId, setSelectedId] = useState(jobs[0].id);
  const [mobileDetail, setMobileDetail] = useState(false);

  // Every job is checked once against the student; the list, the card
  // and the job page all read from these results.
  const all: Row[] = useMemo(() => jobs.map((job) => ({ job, result: evaluate(student, job) })), []);

  const hidden = all.filter((r) => r.result.verdict === 'not');
  const rows = !qualifyOnly
    ? all
    : showHidden
      ? [...all.filter((r) => r.result.verdict !== 'not'), ...hidden]
      : all.filter((r) => r.result.verdict !== 'not');

  const selected = all.find((r) => r.job.id === selectedId) ?? all[0];

  // A short fake load, so the toggle feels like a real search request.
  const setQualify = (on: boolean) => {
    setQualifyOnly(on);
    setShowHidden(false);
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      if (on && selected.result.verdict === 'not') {
        const first = all.find((r) => r.result.verdict !== 'not');
        if (first) setSelectedId(first.job.id);
      }
    }, 450);
  };

  return (
    <div className={`app${mobileDetail ? ' show-detail' : ''}`}>
      <Sidebar />
      <main className="main">
        <TopBar />
        <FilterBar qualifyOnly={qualifyOnly} onToggleQualify={() => setQualify(!qualifyOnly)} />
        <div className="panes">
          <JobList
            rows={rows}
            hiddenCount={hidden.length}
            qualifyOnly={qualifyOnly}
            showHidden={showHidden}
            loading={loading}
            selectedId={selected.job.id}
            onSelect={(id) => {
              setSelectedId(id);
              setMobileDetail(true);
            }}
            onToggleShowHidden={() => setShowHidden(!showHidden)}
            onClearQualify={() => setQualify(false)}
          />
          <JobDetail job={selected.job} result={selected.result} onBack={() => setMobileDetail(false)} />
        </div>
      </main>
      <PrototypeLabel />
    </div>
  );
}
