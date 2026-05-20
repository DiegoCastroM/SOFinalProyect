export interface Node {
  name: string;
  ip: string;
  status: 'ALLOC' | 'IDLE' | 'MIXED' | 'DOWN';
  cpuTotal: number;
  cpuUsed: number;
  memTotalGb: number;
  memUsedGb: number;
  diskPct: number;
  jobs: number;
  model?: string;  
}

export interface Job {
  id: string;
  name: string;
  user: string;
  state: 'RUNNING' | 'PENDING' | 'COMPLETED' | 'FAILED' | 'CANCELLED';
  nodes: string;
  time: string;
  cpus: number;
  memory: string;
}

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

export interface Script {
  id: string;
  name: string;
  content: string;
  description: string;
  createdAt: Date;
}

export interface ClusterStats {
  totalJobs: number;
  runningJobs: number;
  pendingJobs: number;
  completedJobs: number;
  failedJobs: number;
  avgCpuUsage: number;
  avgMemUsage: number;
  uptime: string;
}