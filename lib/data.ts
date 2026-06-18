import { Contract, Company, School } from './types';

// Sample companies data
export const SAMPLE_COMPANIES: Company[] = [
  { id: '1', name: 'ULTRACK', registrationNumber: '1234567890-T' },
  { id: '2', name: 'Test Co', registrationNumber: 'TC123' },
  { id: '3', name: 'Test Company', registrationNumber: 'TEST123' },
  { id: '4', name: 'ABC Solutions', registrationNumber: 'ABC456' },
  { id: '5', name: 'TechCorp Malaysia', registrationNumber: 'TC789' },
];

// Sample schools data
export const SAMPLE_SCHOOLS: School[] = [
  { id: '1', name: 'KOLEJ TINGKATAN ENAM PONTIAN', code: 'KTEP001', state: 'Johor' },
  { id: '2', name: 'SMK Sultan Abu Bakar', code: 'SSAB001', state: 'Johor' },
  { id: '3', name: 'SMK Convent Johor Bahru', code: 'SCJB001', state: 'Johor' },
  { id: '4', name: 'SMK Aminuddin Baki', code: 'SABK001', state: 'Selangor' },
  { id: '5', name: 'SMK Seri Bintang Utara', code: 'SSBU001', state: 'Selangor' },
];

// Sample contracts data
export const SAMPLE_CONTRACTS: Contract[] = [
  {
    id: '1',
    school: 'KOLEJ TINGKATAN ENAM PONTIAN',
    company: 'ULTRACK',
    state: 'Johor',
    createdBy: 'JPN Johor Admin',
    status: 'Rejected',
    date: '2026-06-10',
    description: 'Network infrastructure upgrade project',
  },
  {
    id: '2',
    school: 'SMK Sultan Abu Bakar',
    company: 'TechCorp Malaysia',
    state: 'Johor',
    createdBy: 'JPN Johor Admin',
    status: 'Approved',
    date: '2026-06-08',
    description: 'Computer lab equipment procurement',
  },
  {
    id: '3',
    school: 'SMK Aminuddin Baki',
    company: 'ABC Solutions',
    state: 'Selangor',
    createdBy: 'JPN Selangor Admin',
    status: 'Submitted',
    date: '2026-06-12',
    description: 'Smart classroom installation',
  },
];

// Malaysian states
export const MALAYSIAN_STATES = [
  'Johor',
  'Kedah',
  'Kelantan',
  'Melaka',
  'Negeri Sembilan',
  'Pahang',
  'Perak',
  'Perlis',
  'Pulau Pinang',
  'Sabah',
  'Sarawak',
  'Selangor',
  'Terengganu',
  'Kuala Lumpur',
  'Labuan',
  'Putrajaya',
];
