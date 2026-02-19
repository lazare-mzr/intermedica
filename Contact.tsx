export interface Doctor {
  id: string;
  name: {
    ka: string;
    en: string;
  };
  specialty: {
    ka: string;
    en: string;
  };
  workDays?: {
    ka: string;
    en: string;
  };
  workHours?: {
    ka: string;
    en: string;
  };
  education?: {
    ka: string;
    en: string;
  };
  experience?: {
    ka: string;
    en: string;
  };
  conferences?: {
    ka: string;
    en: string;
  };
}

export interface InvitedDoctor {
  id: string;
  name: {
    ka: string;
    en: string;
  };
  specialty: {
    ka: string;
    en: string;
  };
  description?: {
    ka: string;
    en: string;
  };
}

export interface Service {
  id: string;
  name: {
    ka: string;
    en: string;
  };
}

export type Language = 'ka' | 'en';
