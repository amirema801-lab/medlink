export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  role: 'patient' | 'doctor' | 'admin';
  createdAt: string;
}

export interface SymptomLog {
  id: string;
  userId: string;
  timestamp: string;
  symptoms: string[];
  severity: 'low' | 'medium' | 'high';
  aiAnalysis: string;
  aiRecommendations: string[];
}

export interface EmergencyTicket {
  id: string;
  userId: string;
  location: {
    lat: number;
    lng: number;
    address?: string;
  };
  status: 'pending' | 'dispatched' | 'resolved';
  timestamp: string;
  details: string;
}

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface MedicalRecord {
  id: string;
  userId: string;
  type: 'lab' | 'prescription' | 'scan' | 'note';
  title: string;
  date: string;
  provider: string;
  summary: string;
  fileUrl?: string;
}
