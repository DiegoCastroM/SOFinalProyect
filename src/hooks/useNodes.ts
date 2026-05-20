import { useState, useEffect } from 'react';
import type { Node } from '../types';

export function useNodes() {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchNodes = async () => {
      try {
        setLoading(true);
        
        const mockNodes: Node[] = [
          {
            name: 'andes',
            ip: '192.168.1.10',
            status: 'ALLOC',
            cpuTotal: 32,
            cpuUsed: 24,
            memTotalGb: 32,
            memUsedGb: 24,
            diskPct: 71,
            jobs: 4,
            model: 'Intel Xeon E5-2690',
          },
          {
            name: 'quilla',
            ip: '192.168.1.11',
            status: 'ALLOC',
            cpuTotal: 64,
            cpuUsed: 38,
            memTotalGb: 64,
            memUsedGb: 38,
            diskPct: 59,
            jobs: 256,
            model: 'AMD EPYC 7543',
          },
        ];
        
        setTimeout(() => {
          setNodes(mockNodes);
          setLoading(false);
        }, 500);
        
      } catch (err) {
        setError('Error al cargar los nodos');
        setLoading(false);
      }
    };

    fetchNodes();
  }, []);

  return { nodes, loading, error };
}