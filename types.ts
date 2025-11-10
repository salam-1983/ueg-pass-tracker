export enum BocPassStatus {
  Active = 'Active',
  ExpiringSoon = 'Expiring Soon',
  Expired = 'Expired',
}

export interface BocPass {
  id: string;
  passNumber: string;
  expiryDate: string;
  isEmergency?: boolean;
}

export interface Employee {
  id: string;
  fullName: string;
  position: string;
  department: string;
  nationality: string;
  bocPasses: BocPass[];
  renewalLetterNumber?: string;
  pdfCopy?: File | null;
}

export interface ForeignEmployee extends Employee {
  visaExpiryDate: string;
  workPermitExpiryDate: string;
}

export interface IraqiEmployee extends Employee {}

export enum LetterType {
  New = 'New',
  Renewal = 'Renewal',
  AddToSite = 'Add to Site',
  AddSiteToPass = 'Add Site to Pass',
}

export interface RenewalLetter {
  id: string;
  type: LetterType;
  letterNumber: string;
  creationDate: string;
  sentToBocDate: string;
  employeeCount: number;
  createdBy: string;
  notes?: string;
}

export interface TerminatedEmployee {
  id: string;
  fullName: string;
  position: string;
  department: string;
  terminationNoticeSource: string;
  lastDayOfWork: string;
  isForeigner: boolean;
}

export interface Visitor {
  id: string;
  fullName: string;
  company: string;
  visitPurpose: string;
  passDetails: string;
  entryDate: string;
  exitDate: string;
}

export type Page = 
  | 'dashboard'
  | 'foreign-employees'
  | 'iraqi-employees'
  | 'terminated-foreign'
  | 'terminated-iraqi'
  | 'letters'
  | 'visitors'
  | 'settings';