import { Contract, Company, School } from './types';

// Sample companies data - Expanded
export const SAMPLE_COMPANIES: Company[] = [
  { id: '1', name: 'ULTRACK Technology Sdn Bhd', registrationNumber: '1234567890-T' },
  { id: '2', name: 'Test Corporation', registrationNumber: 'TC123456-T' },
  { id: '3', name: 'ABC Solutions Malaysia', registrationNumber: 'ABC456789-T' },
  { id: '4', name: 'TechCorp Malaysia', registrationNumber: 'TC789012-T' },
  { id: '5', name: 'Digital Edge Systems', registrationNumber: 'DES345678-T' },
  { id: '6', name: 'Smart Education Providers', registrationNumber: 'SEP567890-T' },
  { id: '7', name: 'Innovate Learning Sdn Bhd', registrationNumber: 'ILS678901-T' },
  { id: '8', name: 'Future Tech Solutions', registrationNumber: 'FTS789012-T' },
  { id: '9', name: 'EduConnect Malaysia', registrationNumber: 'ECM890123-T' },
  { id: '10', name: 'Classroom Technologies', registrationNumber: 'CT901234-T' },
  { id: '11', name: 'Prime Infrastructure', registrationNumber: 'PI234567-T' },
  { id: '12', name: 'Global Education Supplies', registrationNumber: 'GES345678-T' },
  { id: '13', name: 'Malaysian EdTech Ventures', registrationNumber: 'MEV456789-T' },
  { id: '14', name: 'School Systems Integration', registrationNumber: 'SSI567890-T' },
  { id: '15', name: 'Academic Resources Corp', registrationNumber: 'ARC678901-T' },
];

// Sample schools data - Expanded
export const SAMPLE_SCHOOLS: School[] = [
  // Johor
  { id: '1', name: 'KOLEJ TINGKATAN ENAM PONTIAN', code: 'KTEP001', state: 'Johor' },
  { id: '2', name: 'SMK Sultan Abu Bakar', code: 'SSAB001', state: 'Johor' },
  { id: '3', name: 'SMK Convent Johor Bahru', code: 'SCJB001', state: 'Johor' },
  { id: '4', name: 'SMK Dato Onn Jaafar', code: 'SDOJ001', state: 'Johor' },
  { id: '5', name: 'SMK Tun Fatimah', code: 'STF001', state: 'Johor' },

  // Selangor
  { id: '6', name: 'SMK Aminuddin Baki', code: 'SABK001', state: 'Selangor' },
  { id: '7', name: 'SMK Seri Bintang Utara', code: 'SSBU001', state: 'Selangor' },
  { id: '8', name: 'SMK Seksyen 3 Shah Alam', code: 'SS3SA001', state: 'Selangor' },
  { id: '9', name: 'SMK King Edward VII', code: 'SKEV001', state: 'Selangor' },
  { id: '10', name: 'SMK Agama Hulu Langat', code: 'SAHL001', state: 'Selangor' },

  // Kuala Lumpur
  { id: '11', name: 'SMK Vivekananda', code: 'SVIVE001', state: 'Kuala Lumpur' },
  { id: '12', name: 'SMK St John', code: 'SSTJ001', state: 'Kuala Lumpur' },
  { id: '13', name: 'SMK Convent Bukit Nanas', code: 'SCBN001', state: 'Kuala Lumpur' },
  { id: '14', name: 'SMK Aminuddin Baki KL', code: 'SABK001', state: 'Kuala Lumpur' },
  { id: '15', name: 'SMK Cheras', code: 'SCH001', state: 'Kuala Lumpur' },

  // Pulau Pinang
  { id: '16', name: 'SMK Penang Free', code: 'SPFS001', state: 'Pulau Pinang' },
  { id: '17', name: 'SMK Chung Hwa Confucian', code: 'SCHC001', state: 'Pulau Pinang' },
  { id: '18', name: 'SMK Convent Green Lane', code: 'SCGL001', state: 'Pulau Pinang' },
  { id: '19', name: 'SMK St George', code: 'SSG001', state: 'Pulau Pinang' },
  { id: '20', name: 'SMK Abdullah Munshi', code: 'SAM001', state: 'Pulau Pinang' },

  // Perak
  { id: '21', name: 'SMK Anderson', code: 'SAN001', state: 'Perak' },
  { id: '22', name: 'SMK Convent Ipoh', code: 'SCI001', state: 'Perak' },
  { id: '23', name: 'SMK Raja Chulan', code: 'SRC001', state: 'Perak' },
  { id: '24', name: 'SMK St Michael', code: 'SSM001', state: 'Perak' },
  { id: '25', name: 'SMK Dato Abdul Razak', code: 'SDAR001', state: 'Perak' },

  // Kedah
  { id: '26', name: 'SMK Sultan Abdul Halim', code: 'SSAH001', state: 'Kedah' },
  { id: '27', name: 'SMK Aminuddin Baki Alor Setar', code: 'SAAB001', state: 'Kedah' },
  { id: '28', name: 'SMK Ibrahim', code: 'SIM001', state: 'Kedah' },
  { id: '29', name: 'SMK Convent Alor Setar', code: 'SCAS001', state: 'Kedah' },
  { id: '30', name: 'SMK Teluk Chengai', code: 'STC001', state: 'Kedah' },

  // Kelantan
  { id: '31', name: 'SMK Kota Bharu', code: 'SKB001', state: 'Kelantan' },
  { id: '32', name: 'SMK Sultan Ismail', code: 'SSI001', state: 'Kelantan' },
  { id: '33', name: 'SMK Jeli', code: 'SJ001', state: 'Kelantan' },
  { id: '34', name: 'SMK Wakaf Bharu', code: 'SWB001', state: 'Kelantan' },
  { id: '35', name: 'SMK Machang', code: 'SM001', state: 'Kelantan' },

  // Pahang
  { id: '36', name: 'SMK Sultan Abu Bakar', code: 'SSAB001', state: 'Pahang' },
  { id: '37', name: 'SMK Tanah Putih', code: 'STP001', state: 'Pahang' },
  { id: '38', name: 'SMK Semantan', code: 'SSM001', state: 'Pahang' },
  { id: '39', name: 'SMK Clifford', code: 'SC001', state: 'Pahang' },
  { id: '40', name: 'SMK Bukit Rangin', code: 'SBR001', state: 'Pahang' },

  // Negeri Sembilan
  { id: '41', name: 'SMK King George V', code: 'SKG001', state: 'Negeri Sembilan' },
  { id: '42', name: 'SMK Seri Ampangan', code: 'SSA001', state: 'Negeri Sembilan' },
  { id: '43', name: 'SMK Dato Mohd Said', code: 'SDMS001', state: 'Negeri Sembilan' },
  { id: '44', name: 'SMK Tuanku Abdul Rahman', code: 'STAR001', state: 'Negeri Sembilan' },
  { id: '45', name: 'SMK Bukit Menteri', code: 'SBM001', state: 'Negeri Sembilan' },

  // Melaka
  { id: '46', name: 'SMK Tingkatan 4 Melaka', code: 'STM001', state: 'Melaka' },
  { id: '47', name: 'SMK Sultan Mahmud', code: 'SSM001', state: 'Melaka' },
  { id: '48', name: 'SMK St Francis', code: 'SSF001', state: 'Melaka' },
  { id: '49', name: 'SMK Canossa Convent', code: 'SCC001', state: 'Melaka' },
  { id: '50', name: 'SMK Gajah Berang', code: 'SGB001', state: 'Melaka' },

  // Terengganu
  { id: '51', name: 'SMK Sultan Sulaiman', code: 'SSS001', state: 'Terengganu' },
  { id: '52', name: 'SMK Chukai', code: 'SC001', state: 'Terengganu' },
  { id: '53', name: 'SMK Tengku Mahmud', code: 'STM001', state: 'Terengganu' },
  { id: '54', name: 'SMK Manir', code: 'SM001', state: 'Terengganu' },
  { id: '55', name: 'SMK Seri Nering', code: 'SSN001', state: 'Terengganu' },

  // Perlis
  { id: '56', name: 'SMK Derma', code: 'SD001', state: 'Perlis' },
  { id: '57', name: 'SMK Syed Alwi', code: 'SSA001', state: 'Perlis' },
  { id: '58', name: 'SMK Arau', code: 'SA001', state: 'Perlis' },
  { id: '59', name: 'SMK Perlis', code: 'SP001', state: 'Perlis' },
  { id: '60', name: 'SMK Beseri', code: 'SB001', state: 'Perlis' },

  // Sabah
  { id: '61', name: 'SMK La Salle', code: 'SLS001', state: 'Sabah' },
  { id: '62', name: 'SMK St Francis Xavier', code: 'SSFX001', state: 'Sabah' },
  { id: '63', name: 'SMK Sandakan', code: 'SS001', state: 'Sabah' },
  { id: '64', name: 'SMK Tshung Tsin', code: 'STT001', state: 'Sabah' },
  { id: '65', name: 'SMK Keningau', code: 'SK001', state: 'Sabah' },

  // Sarawak
  { id: '66', name: 'SMK Green Road', code: 'SGR001', state: 'Sarawak' },
  { id: '67', name: 'SMK St Joseph', code: 'SSJ001', state: 'Sarawak' },
  { id: '68', name: 'SMK Kuching High', code: 'SKH001', state: 'Sarawak' },
  { id: '69', name: 'SMK Sibu', code: 'SS001', state: 'Sarawak' },
  { id: '70', name: 'SMK Miri', code: 'SM001', state: 'Sarawak' },

  // Putrajaya
  { id: '71', name: 'SMK Putrajaya Presint 9', code: 'SPP901', state: 'Putrajaya' },
  { id: '72', name: 'SMK Putrajaya Presint 11', code: 'SPP111', state: 'Putrajaya' },
  { id: '73', name: 'SMK Putrajaya Presint 14', code: 'SPP141', state: 'Putrajaya' },
  { id: '74', name: 'SMK Putrajaya Presint 16', code: 'SPP161', state: 'Putrajaya' },
  { id: '75', name: 'SMK Putrajaya Presint 18', code: 'SPP181', state: 'Putrajaya' },

  // Labuan
  { id: '76', name: 'SMK Labuan', code: 'SL001', state: 'Labuan' },
  { id: '77', name: 'SMK St Anne', code: 'SSA001', state: 'Labuan' },
  { id: '78', name: 'SMK Catholic Labuan', code: 'SCL001', state: 'Labuan' },
  { id: '79', name: 'SMK Rusila', code: 'SR001', state: 'Labuan' },
  { id: '80', name: 'SMK Sagarukung', code: 'SS001', state: 'Labuan' },
];

// Malaysian states - moved before generateContracts to avoid initialization error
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

// Sample contracts data - Expanded with diverse dates and statuses
const generateContracts = (): Contract[] => {
  const contracts: Contract[] = [];
  const statuses: Contract['status'][] = ['Approved', 'Submitted', 'Rejected', 'Draft', 'Revision'];
  const companies = SAMPLE_COMPANIES;
  const schools = SAMPLE_SCHOOLS;
  const jpnAdmins = ['KPM HQ Admin', ...MALAYSIAN_STATES.map(s => `JPN ${s} Admin`)];

  // Generate contracts for the past 6 months with realistic distribution
  const today = new Date();
  for (let i = 0; i < 150; i++) {
    const daysAgo = Math.floor(Math.random() * 180);
    const contractDate = new Date(today);
    contractDate.setDate(contractDate.getDate() - daysAgo);

    const school = schools[Math.floor(Math.random() * schools.length)];
    const company = companies[Math.floor(Math.random() * companies.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const createdBy = status === 'Draft' || status === 'Submitted' || status === 'Revision'
      ? `JPN ${school.state} Admin`
      : (status === 'Approved' ? 'KPM HQ Admin' : `JPN ${school.state} Admin`);

    contracts.push({
      id: String(i + 1),
      school: school.name,
      company: company.name,
      state: school.state,
      createdBy,
      status,
      date: contractDate.toISOString().split('T')[0],
      description: `${['IT Infrastructure', 'Computer Lab', 'Smart Classroom', 'Network Upgrade', 'Equipment Procurement', 'Security System', 'Digital Learning Platform', 'School Management System'][Math.floor(Math.random() * 8)]} project`,
    });
  }

  // Sort by date descending
  return contracts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const SAMPLE_CONTRACTS: Contract[] = generateContracts();

// Helper function to get monthly data for charts
export const getMonthlySubmissions = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const monthlyData = months.map(() => Math.floor(Math.random() * 50) + 10);
  return { months, data: monthlyData };
};
