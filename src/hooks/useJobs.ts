import { useState, useEffect } from 'react';
import type { Job } from '../types';

export function useJobs() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        
        const mockJobs: Job[] = [
          { id: '105432', name: 'cfd_simulation_run3', user: 'rcamargo', state: 'RUNNING', nodes: 'andes', time: '02:14:33', cpus: 8, memory: '32G' },
          { id: '105431', name: 'ml_train_bert_base', user: 'dcastro', state: 'RUNNING', nodes: 'quilla', time: '05:42:10', cpus: 16, memory: '64G' },
          { id: '105430', name: 'genomics_pipeline', user: 'abenites', state: 'RUNNING', nodes: 'quilla', time: '01:08:22', cpus: 4, memory: '16G' },
          { id: '105433', name: 'weather_forecast', user: 'rcamargo', state: 'PENDING', nodes: 'andes', time: '00:00:00', cpus: 8, memory: '16G' },
        ];
        
        setTimeout(() => {
          setJobs(mockJobs);
          setLoading(false);
        }, 500);
        
      } catch (err) {
        setError('Error al cargar los jobs');
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const submitJob = async (jobData: Omit<Job, 'id' | 'state' | 'time'>) => {
    try {
      const newJob: Job = {
        ...jobData,
        id: (Math.random() * 1000000).toFixed(0),
        state: 'PENDING',
        time: '00:00:00',
      };
      
      
      setJobs(prev => [newJob, ...prev]);
      return newJob;
      
    } catch (err) {
      setError('Error al enviar el job');
      throw err;
    }
  };
  return { 
    jobs, 
    loading, 
    error, 
    submitJob,  
  };
}