// src/hooks/useQueue.ts

import { useState, useEffect } from 'react';

export interface QueueJob {
  id: string;
  name: string;
  user: string;
  partition: string;
  cpu: number;
  mem: string;
  waitSeconds: number;
  priority: 'high' | 'medium' | 'low';
  submitTime: Date;
}

export function useQueue() {
  const [queue, setQueue] = useState<QueueJob[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchQueue = async () => {
      try {
        setLoading(true);
        
        const mockQueue: QueueJob[] = [
          {
            id: '105433',
            name: 'weather_forecast',
            user: 'rcamargo',
            partition: 'normal',
            cpu: 8,
            mem: '16G',
            waitSeconds: 2340, 
            priority: 'high',
            submitTime: new Date(Date.now() - 2340000),
          },
          {
            id: '105434',
            name: 'dna_sequencing',
            user: 'abenites',
            partition: 'gpu',
            cpu: 16,
            mem: '64G',
            waitSeconds: 1200, 
            priority: 'medium',
            submitTime: new Date(Date.now() - 1200000),
          },
          {
            id: '105435',
            name: 'climate_model',
            user: 'dcastro',
            partition: 'normal',
            cpu: 32,
            mem: '128G',
            waitSeconds: 480, 
            priority: 'medium',
            submitTime: new Date(Date.now() - 480000),
          },
          {
            id: '105436',
            name: 'backup_job',
            user: 'admin',
            partition: 'low',
            cpu: 2,
            mem: '4G',
            waitSeconds: 9600,
            priority: 'low',
            submitTime: new Date(Date.now() - 9600000),
          },
        ];
        
        setTimeout(() => {
          setQueue(mockQueue);
          setLoading(false);
        }, 500);
        
      } catch (err) {
        setError('Error al cargar la cola de trabajos');
        setLoading(false);
      }
    };

    fetchQueue();

    const interval = setInterval(fetchQueue, 10000);

    return () => clearInterval(interval);
    
  }, []);

  const removeFromQueue = async (jobId: string) => {
    try {
      
      setQueue(prev => prev.filter(job => job.id !== jobId));
    } catch (err) {
      setError('Error al cancelar el job');
      throw err;
    }
  };

  const changePriority = async (jobId: string, newPriority: 'high' | 'medium' | 'low') => {
    try {
      
      setQueue(prev => prev.map(job =>
        job.id === jobId ? { ...job, priority: newPriority } : job
      ));
    } catch (err) {
      setError('Error al cambiar la prioridad');
      throw err;
    }
  };

  return {
    queue,
    loading,
    error,
    removeFromQueue,   
    changePriority,     
  };
}