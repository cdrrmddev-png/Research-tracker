export type DivisionCode = 'HMD' | 'PDMD' | 'DPD' | 'ROD';

export type RecordStatus = 'Endorsed' | 'Validation' | 'Cancelled';

export type AppView = 'library' | 'tracker' | 'documents' | 'submit' | 'guide';

export interface DivisionInfo {
  code: DivisionCode;
  name: string;
  shortName: string;
  description: string;
  accentHex: string;
}

export interface ResearchRecord {
  id: string;
  dateReceived: string;
  isoDate: string;
  icNumber: string;
  routeDescription: string;
  researchers: string[];
  institution: string;
  institutionShort: string;
  title: string;
  hasFormalTitle: boolean;
  actionTaken: string;
  status: RecordStatus;
  divisions: DivisionCode[];
  fileName: string;
}

export const EXTERNAL_LINKS = {
  JOTFORM_URL: 'https://form.jotform.com/263068450971462',
  DRIVE_FOLDER_ID: '19YU5KHzCs3XOKXOMyLMMGb4a6Wg4AQc5',
  DRIVE_FOLDER_URL:
    'https://drive.google.com/drive/folders/19YU5KHzCs3XOKXOMyLMMGb4a6Wg4AQc5',
  DRIVE_EMBED_LIST_URL:
    'https://drive.google.com/embeddedfolderview?id=19YU5KHzCs3XOKXOMyLMMGb4a6Wg4AQc5#list',
  DRIVE_EMBED_GRID_URL:
    'https://drive.google.com/embeddedfolderview?id=19YU5KHzCs3XOKXOMyLMMGb4a6Wg4AQc5#grid',
} as const;

export const DIVISIONS: DivisionInfo[] = [
  {
    code: 'HMD',
    name: 'Hazards Monitoring Division',
    shortName: 'Hazards Monitoring',
    description:
      'Hazard assessments, climate-related records, accident and emergency incident logs, and geographic risk data.',
    accentHex: '#1D5FA8',
  },
  {
    code: 'PDMD',
    name: 'Planning and Data Management Division',
    shortName: 'Planning & Data Mgmt',
    description:
      'Disaster risk reduction planning references, spatial datasets, and institutional information management.',
    accentHex: '#5E3FA3',
  },
  {
    code: 'DPD',
    name: 'Disaster Preparedness Division',
    shortName: 'Disaster Preparedness',
    description:
      'Preparedness reference materials, community training resources, and barangay readiness frameworks.',
    accentHex: '#2F6F29',
  },
  {
    code: 'ROD',
    name: 'Response Operations Division',
    shortName: 'Response Operations',
    description:
      'Emergency response operations records, field coordination protocols, and incident dispatch documentation.',
    accentHex: '#A84A14',
  },
];

export const DIVISION_MAP: Record<DivisionCode, DivisionInfo> = DIVISIONS.reduce(
  (acc, div) => {
    acc[div.code] = div;
    return acc;
  },
  {} as Record<DivisionCode, DivisionInfo>
);

export const TRACKER_RECORDS: ResearchRecord[] = [
  {
    id: 'rec-4755',
    dateReceived: '7 Oct 26',
    isoDate: '2026-10-07',
    icNumber: '4755',
    routeDescription: 'Request for Validators for Research',
    researchers: ['Engr. Wen Kok L. Chiang II'],
    institution: 'Father Saturnino Urios University (FSUU) - Graduate School',
    institutionShort: 'FSUU Graduate School',
    title:
      'Implementation of Risk Disaster and Management of Barangays Along the Agusan River in Butuan City',
    hasFormalTitle: true,
    actionTaken: 'Research Instrument Validation Form and result',
    status: 'Validation',
    divisions: [],
    fileName: '2026-10-07_IC-4755',
  },
  {
    id: 'rec-ocm-20261007',
    dateReceived: '7 Oct 26',
    isoDate: '2026-10-07',
    icNumber: '[FROM OCM]',
    routeDescription: 'Request for Validators for Research',
    researchers: ['Engr. Wen Kok L. Chiang II'],
    institution: 'Father Saturnino Urios University (FSUU) - Graduate School',
    institutionShort: 'FSUU Graduate School',
    title:
      'Implementation of Risk Disaster and Management of Barangays Along the Agusan River in Butuan City',
    hasFormalTitle: true,
    actionTaken: 'Research Instrument Validation Form and result',
    status: 'Validation',
    divisions: [],
    fileName: '2026-10-07_CGB_Request for Validators for Research',
  },
  {
    id: 'rec-4661',
    dateReceived: '10 Oct 26',
    isoDate: '2026-10-10',
    icNumber: '4661',
    routeDescription:
      'Request for Hazard, Disaster Risk, and Climate-Related Data for Research Study',
    researchers: ['Shanaiah Isabel Minoza', 'Jiferjuen G. Gonzaga'],
    institution:
      'University of Science and Technology of Southern Philippines (USTP)',
    institutionShort: 'USTP',
    title:
      'Mixed-Use Commercial: Proposed Riverfront Cultural Mixed-Use Development Complex in Butuan City',
    hasFormalTitle: true,
    actionTaken: 'Endorsed to HMD',
    status: 'Endorsed',
    divisions: ['HMD'],
    fileName:
      '2026-10-05-IC_4661_Request for Hazard, Disaster Risk, and Climate-Related Data for Research Study.pdf',
  },
  {
    id: 'rec-5223',
    dateReceived: '27 Oct 26',
    isoDate: '2026-10-27',
    icNumber: '5223',
    routeDescription:
      'Req. for Data Regarding Reported Accidents, Fire Incidents, and other Household Emergencies',
    researchers: ['Marc Jed Lague'],
    institution: 'Father Saturnino Urios University (FSUU)',
    institutionShort: 'FSUU',
    title:
      'First-Aid Knowledge and Self-Reported Emergency Practices among Household Heads',
    hasFormalTitle: true,
    actionTaken: 'Endorsed to HMD',
    status: 'Endorsed',
    divisions: ['HMD'],
    fileName: '2026-10-27 IC-5223 RESEARCH.pdf',
  },
  {
    id: 'rec-5365',
    dateReceived: '17 Nov 26',
    isoDate: '2026-11-17',
    icNumber: '5365',
    routeDescription:
      'Request Access to Data Related to Disaster and Preparedness Measures for Research Purposes',
    researchers: ['Almera Rose C. Alianza'],
    institution: 'Father Saturnino Urios University (FSUU)',
    institutionShort: 'FSUU',
    title: 'Data Related to Disaster and Preparedness Measures (Untitled Request)',
    hasFormalTitle: false,
    actionTaken: 'CANCELLED',
    status: 'Cancelled',
    divisions: [],
    fileName:
      'Scan2026-11-16 IC-5365 RESEARCH Data Related to Disaster Preparedness.pdf',
  },
  {
    id: 'rec-5857',
    dateReceived: '26 Nov 26',
    isoDate: '2026-11-26',
    icNumber: '5857',
    routeDescription:
      'Request Data and Records of Road Crash Accident for Thesis Entitled "Developing GIS-Based Spatial Optimization Map for Emergency Response Station Coverage in Road Accident-Prone Areas of Butuan City"',
    researchers: ['Quinn Ralph Gabrielle O. Decena'],
    institution: 'Caraga State University (CSU)',
    institutionShort: 'CSU',
    title:
      'Developing GIS-Based Spatial Optimization Map for Emergency Response Station Coverage in Road Accident-Prone Areas of Butuan City',
    hasFormalTitle: true,
    actionTaken: 'Endorsed to HMD',
    status: 'Endorsed',
    divisions: ['HMD'],
    fileName: '2026-11-27 IC-5857 RESEARCH.pdf',
  },
  {
    id: 'rec-6287',
    dateReceived: '15 Dec 26',
    isoDate: '2026-12-15',
    icNumber: '6287',
    routeDescription:
      'Req. for Geographic and Environmental Data Covering All Puroks of Brgy Lumbocan for Academic Research and Thesis Purpose',
    researchers: ['Kyle Andrew P. Ancheta'],
    institution: 'Caraga State University (CSU)',
    institutionShort: 'CSU',
    title:
      'Geographic and Environmental Data Covering All Puroks of Brgy Lumbocan for Academic Research and Thesis Purpose',
    hasFormalTitle: true,
    actionTaken: 'Endorsed to HMD',
    status: 'Endorsed',
    divisions: ['HMD'],
    fileName: '12-16-26 IC-6287 RESEARCH.pdf',
  },
  {
    id: 'rec-6311',
    dateReceived: '15 Dec 26',
    isoDate: '2026-12-15',
    icNumber: '6311',
    routeDescription:
      'Request for Access to Disaster Preparedness Reference Materials for Research',
    researchers: ['Mariel G. Cabusao'],
    institution: 'Merchant Marine Academy of Caraga, Inc.',
    institutionShort: 'MMAC',
    title:
      'Disaster Preparedness Reference Materials Request (Untitled Request)',
    hasFormalTitle: false,
    actionTaken: 'Endorsed to DPD',
    status: 'Endorsed',
    divisions: ['DPD'],
    fileName: '12-16-26 IC-6311 RESEARCH.pdf',
  },
  {
    id: 'rec-6312',
    dateReceived: '16 Dec 26',
    isoDate: '2026-12-16',
    icNumber: '6312',
    routeDescription:
      'Request for Available Disaster Risk and Hazard Information for the Selected Thesis Title: A Proposed Veterinary Medical and Zoonotic Disease Research Complex in Caraga',
    researchers: ['Jebert S. Managuit', 'Cyriel Auditor', 'Yuri Dianalan'],
    institution:
      'University of Science and Technology of Southern Philippines (USTP)',
    institutionShort: 'USTP',
    title:
      'A Proposed Veterinary Medical and Zoonotic Disease Research Complex in Caraga',
    hasFormalTitle: true,
    actionTaken: 'Endorsed to HMD, PDMD',
    status: 'Endorsed',
    divisions: ['HMD', 'PDMD'],
    fileName: '12-16-26 IC-6312 RESEARCH.pdf',
  },
  {
    id: 'rec-6313',
    dateReceived: '16 Dec 26',
    isoDate: '2026-12-16',
    icNumber: '6313',
    routeDescription:
      'Request for Available Disaster Risk and Hazard Information for the Selected Thesis Title: A Proposed Integrated Entertainment Lifestyle District in Butuan City',
    researchers: ['Jana Kathryn B. Agustin', 'Honey Mae D. Tan'],
    institution:
      'University of Science and Technology of Southern Philippines (USTP)',
    institutionShort: 'USTP',
    title:
      'A Proposed Integrated Entertainment Lifestyle District in Butuan City',
    hasFormalTitle: true,
    actionTaken: 'Endorsed to HMD, PDMD',
    status: 'Endorsed',
    divisions: ['HMD', 'PDMD'],
    fileName: '',
  },
];

export function formatIcLabel(icNumber: string): string {
  return icNumber.startsWith('[') ? icNumber : `IC-${icNumber}`;
}

export function getStatusTextClass(status: RecordStatus): string {
  switch (status) {
    case 'Endorsed':
      return 'text-[#166534]';
    case 'Validation':
      return 'text-[#1E40AF]';
    case 'Cancelled':
      return 'text-[#991B1B]';
  }
}

export function getUniqueInstitutions(records: ResearchRecord[]): string[] {
  return Array.from(new Set(records.map((r) => r.institutionShort))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function getResearcherCounts(
  records: ResearchRecord[]
): Array<{ name: string; count: number }> {
  const tally = new Map<string, number>();
  records.forEach((record) => {
    record.researchers.forEach((name) => {
      tally.set(name, (tally.get(name) ?? 0) + 1);
    });
  });
  return Array.from(tally.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

function escapeCsvCell(value: string): string {
  if (value.includes('"') || value.includes(',') || value.includes('\n')) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function exportRecordsToCsv(records: ResearchRecord[]): void {
  const header = [
    'Date Received',
    'IC - Number',
    'Route Description',
    'Researcher',
    'Institution of Researcher',
    'Research Title',
    'CDRRMD Actions Taken',
    'File',
  ];
  const rows = records.map((r) => [
    r.dateReceived,
    r.icNumber,
    r.routeDescription,
    r.researchers.join('; '),
    r.institution,
    r.hasFormalTitle ? r.title : '-',
    r.actionTaken,
    r.fileName,
  ]);
  const csv = [header, ...rows]
    .map((line) => line.map(escapeCsvCell).join(','))
    .join('\r\n');

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'cdrrmd-research-tracker.csv';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
