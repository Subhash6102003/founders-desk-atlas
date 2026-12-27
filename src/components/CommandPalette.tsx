import { useEffect, useMemo, useRef, useState } from 'react';
import { CornerDownLeft, Search, X } from 'lucide-react';
import { searchAtlas } from '../data';
import { navigate } from '../lib/router';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
}

export function CommandPalette({ open, onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const hits = useMemo(() => searchAtlas(query, 18), [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIdx((i) => Math.min(Math.max(0, hits.length - 1), i + 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIdx((i) => Math.max(0, i - 1));
      } else if (e.key === 'Enter' && hits[selectedIdx]) {
        e.preventDefault();
        navigate(hits[selectedIdx].target);
        onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, hits, selectedIdx, onClose]);

  if (!open) return null;

  return (
    <div
      className="backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Search Founder's Desk Atlas"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel">
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            padding: '12px 14px',
            borderBottom: '1px solid var(--border-hairline)',
          }}
        >
          <Search size={17} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search Kubernetes, Linked List, Go, Flutter, RAID, Reels, Prompts..."
            style={{
              flex: 1,
              border: 0,
              background: 'transparent',
              fontSize: '0.95rem',
              outline: 'none',
            }}
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <X size={15} />
          </button>
        </div>

        <div className="modal-results">
          {hits.length === 0 ? (
            <div className="state-panel" style={{ margin: '12px', padding: '24px' }}>
              <p style={{ fontSize: '0.88rem', marginBottom: '10px' }}>
                No matches for <strong>"{query}"</strong>.
              </p>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setQuery('')}>
                Reset search
              </button>
            </div>
          ) : (
            <ul>
              {hits.map((hit, idx) => (
                <li key={hit.id}>
                  <button
                    type="button"
                    className={`palette-item ${idx === selectedIdx ? 'selected' : ''}`}
                    onMouseEnter={() => setSelectedIdx(idx)}
                    onClick={() => {
                      navigate(hit.target);
                      onClose();
                    }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <strong style={{ fontSize: '0.88rem', color: 'var(--ink-primary)' }}>{hit.title}</strong>
                        <span className="tag" style={{ fontSize: '0.66rem' }}>{hit.kind}</span>
                      </div>
                      <div style={{ fontSize: '0.76rem', color: 'var(--ink-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {hit.subtitle}
                      </div>
                    </div>
                    <CornerDownLeft size={14} style={{ color: 'var(--ink-muted)', flexShrink: 0 }} />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div
          style={{
            padding: '8px 14px',
            borderTop: '1px solid var(--border-hairline)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.72rem',
            color: 'var(--ink-muted)',
          }}
          className="mono"
        >
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
          <span>{hits.length} shown</span>
        </div>
      </div>
    </div>
  );
}
