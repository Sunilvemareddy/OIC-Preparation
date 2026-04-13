import { useEffect, useRef } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: true,
  theme: 'default',
  securityLevel: 'loose',
  fontFamily: 'Inter, system-ui, sans-serif',
});

interface MermaidProps {
  chart: string;
}

export default function Mermaid({ chart }: MermaidProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      mermaid.contentLoaded();
      // We need to re-render if the chart changes
      const renderChart = async () => {
        try {
          // Clear previous content
          ref.current!.innerHTML = '';
          const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
          const { svg } = await mermaid.render(id, chart);
          if (ref.current) {
            ref.current.innerHTML = svg;
          }
        } catch (error) {
          console.error('Mermaid rendering failed:', error);
        }
      };
      renderChart();
    }
  }, [chart]);

  return (
    <div 
      ref={ref} 
      className="flex justify-center my-8 p-4 bg-white rounded-xl shadow-sm border border-slate-100 overflow-x-auto"
    />
  );
}
