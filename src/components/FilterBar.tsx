import { ChevronDown, Search, SlidersHorizontal } from 'lucide-react';

interface Props {
  qualifyOnly: boolean;
  onToggleQualify: () => void;
}

const shortcuts = [
  { emoji: '🌱', label: 'No experience required' },
  { emoji: '🤫', label: 'Under 10 applicants' },
  { emoji: '☀️', label: 'Summer 2027 Internships' },
  { emoji: '🏫', label: 'On campus' },
];

export function FilterBar({ qualifyOnly, onToggleQualify }: Props) {
  return (
    <div className="filterbar">
      <div className="filters-row">
        <label className="search">
          <Search size={20} strokeWidth={1.7} />
          <input defaultValue="software engineer intern" aria-label="Describe a job you want" />
        </label>
        <button className="pill">
          Your school's collections <ChevronDown size={16} />
        </button>
        <button className="pill">
          Location <ChevronDown size={16} />
        </button>
        <button className="pill">
          Job type <ChevronDown size={16} />
        </button>
        <button className="pill">
          <SlidersHorizontal size={16} /> Filters
        </button>
        <button className="pill ghost">Clear all</button>
      </div>
      <div className="shortcuts">
        <span className="shortcuts-label">Shortcuts</span>
        <button
          className={`chip chip-new${qualifyOnly ? ' on' : ''}`}
          aria-pressed={qualifyOnly}
          onClick={onToggleQualify}
        >
          <span aria-hidden>✅</span> Jobs I qualify for
        </button>
        {shortcuts.map((s) => (
          <button className="chip" key={s.label}>
            <span aria-hidden>{s.emoji}</span> {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
