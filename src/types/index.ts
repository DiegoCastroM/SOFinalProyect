export interface QueueJob {
  id: string
  name: string
  user: string
  partition: string
  cpu: string
  mem: string
  waitSeconds: number
  priority: 'high' | 'normal' | 'low'
}

export interface ThroughputPoint {
  label: string
  andes: number
  quilla: number
}

export interface UsagePoint {
  label: string
  andes: number
  quilla: number
}

export interface Stats {
  totalJobs: number
  completedJobs: number
  failedJobs: number
  avgJobTime: string
  throughput: ThroughputPoint[]
  cpuUsage: UsagePoint[]
  memUsage: UsagePoint[]
}

export interface Script {
  id: string
  name: string
  content: string
  description: string
  createdAt: Date
  updatedAt: undefined | Date
}

export interface SaveScriptPayload {
  id: string | null
  name: string
  content: string
}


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
  mem: string;
  waitSeconds: number;
  submitTime: Date;
}

export interface Script {
  id: string;
  name: string;
  content: string;
  description: string;
  createdAt: Date;
  updatedAt: undefined | Date;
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
