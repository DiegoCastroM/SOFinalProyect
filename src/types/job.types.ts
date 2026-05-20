export interface Job {
  id: string;
  name: string;
  user: string;
  state: 'RUNNING' | 'PENDING' | 'COMPLETED' | 'FAILED';
  nodes: string;
  time: string;
  cpus: number;
  memory: string;
}
