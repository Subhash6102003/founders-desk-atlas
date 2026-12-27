import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';
import { getAsciiDiagramForNode } from '../../data/nodeAsciiMaps';

interface NodeAsciiDiagramProps {
  nodeId: string;
  title: string;
}

/** Displays a unique, copyable ASCII architecture & workflow blueprint for every Atlas node. */
export function NodeAsciiDiagram({ nodeId, title }: NodeAsciiDiagramProps) {
  const [copied, setCopied] = useState(false);
  const spec = getAsciiDiagramForNode(nodeId, title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(spec.diagram);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="viz-root" aria-label={`ASCII Architecture Blueprint for ${title}`}>
      <div className="viz-header">
        <div style={{ minWidth: 0 }}>
          <span className="tag tag-accent mono" style={{ marginBottom: '6px' }}>
            <Terminal size={12} /> Unique ASCII Blueprint
          </span>
          <h3 className="viz-title">{spec.heading}</h3>
          <p className="viz-sub">{spec.caption}</p>
        </div>
        <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopy}>
          {copied ? <Check size={13} /> : <Copy size={13} />}
          {copied ? 'Copied ASCII' : 'Copy Diagram'}
        </button>
      </div>
      <div className="viz-body" style={{ paddingTop: '14px' }}>
        <pre
          className="code-block"
          style={{
            margin: 0,
            fontSize: '0.73rem',
            lineHeight: 1.48,
            padding: '16px 18px',
            overflowX: 'auto',
            whiteSpace: 'pre',
            letterSpacing: '0.01em',
          }}
        >
          {spec.diagram}
        </pre>
      </div>
    </section>
  );
}
