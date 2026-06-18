export type UserRole = 'KPM' | 'JPN';

export type ContractStatus = 'Draft' | 'Submitted' | 'Approved' | 'Rejected' | 'Revision';

export interface User {
  id: string;
  name: string;
  email: string;
  password: string;
  role: UserRole;
  state?: string;
}

export interface Contract {
  id: string;
  school: string;
  company: string;
  state: string;
  createdBy: string;
  status: ContractStatus;
  date: string;
  description?: string;
}

export interface Company {
  id: string;
  name: string;
  registrationNumber: string;
}

export interface School {
  id: string;
  name: string;
  code: string;
  state: string;
}
