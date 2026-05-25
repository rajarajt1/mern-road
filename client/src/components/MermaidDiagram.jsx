import mermaid from 'mermaid';
import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';

export default function MermaidDiagram({ chart }) {
  const containerRef = useRef(null);
  const { theme } = useTheme();

  useEffect(() => {
    let canceled = false;

    async function render() {
      if (!containerRef.current) return;

      mermaid.initialize({
        startOnLoad: false,
        theme: theme === 'dark' ? 'dark' : 'default',
        themeVariables: {
          primaryColor: '#7c3aed',
          primaryTextColor: theme === 'dark' ? '#e2e8f0' : '#111827',
          fontFamily: 'Inter, sans-serif'
        }
      });

      const id = `m-${Math.random().toString(36).slice(2)}`;

      try {
        const { svg } = await mermaid.render(id, chart);
        if (!canceled && containerRef.current) {
          containerRef.current.innerHTML = svg;
        }
      } catch {
        if (!canceled && containerRef.current) {
          containerRef.current.innerHTML = '<p class="text-sm text-red-500">Could not render roadmap diagram.</p>';
        }
      }
    }

    render();

    return () => {
      canceled = true;
    };
  }, [chart, theme]);

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <div ref={containerRef} />
    </div>
  );
}
