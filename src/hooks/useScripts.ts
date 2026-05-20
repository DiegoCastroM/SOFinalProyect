import { useState, useEffect, type ReactNode } from 'react';
import type { Script } from '../types';

export function useScripts() {
  const [scripts, setScripts] = useState<Script[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchScripts = async () => {
      try {
        setLoading(true);
        const mockScripts: Script[] = [
          {
            id: '1', name: 'job_submit.slurm', content: '#!/bin/bash\n#SBATCH --job-name=test', description: 'Script para enviar jobs', createdAt: new Date(),
            updatedAt: undefined
          },
          {
            id: '2', name: 'cleanup.sh', content: '#!/bin/bash\nrm -rf temp/*', description: 'Limpia archivos temporales', createdAt: new Date(),
            updatedAt: undefined
          },
        ];
        
        setTimeout(() => {
          setScripts(mockScripts);
          setLoading(false);
        }, 500);
      } catch (err) {
        setError('Error al cargar los scripts');
        setLoading(false);
      }
    };

    fetchScripts();
  }, []);

  const saveScript = async (scriptData: { 
    id?: string | null;  
    name: string; 
    content: string;
    description?: string;
  }) => {
    try {
      if (scriptData.id) {
        setScripts(prev => prev.map(script =>
          script.id === scriptData.id
            ? { 
                ...script, 
                name: scriptData.name, 
                content: scriptData.content,
                description: scriptData.description || script.description,
                updatedAt: new Date() 
              }
            : script
        ));
      } else {
        const newScript: Script = {
          id: Date.now().toString(),
          name: scriptData.name,
          content: scriptData.content,
          description: scriptData.description || '',
          createdAt: new Date(),
          updatedAt: new Date(),
        };
        setScripts(prev => [...prev, newScript]);
      }
    } catch (err) {
      setError('Error al guardar el script');
      throw err;
    }
  };

  const deleteScript = async (id: string) => {
    try {
      setScripts(prev => prev.filter(script => script.id !== id));
    } catch (err) {
      setError('Error al eliminar el script');
      throw err;
    }
  };

  const updateScript = async (id: string, updates: Partial<Script>) => {
    try {
      setScripts(prev => prev.map(script => 
        script.id === id ? { ...script, ...updates } : script
      ));
    } catch (err) {
      setError('Error al actualizar el script');
      throw err;
    }
  };

  return {
    scripts,        
    loading,        
    error,          
    saveScript,     
    deleteScript,   
    updateScript,   
  };
}