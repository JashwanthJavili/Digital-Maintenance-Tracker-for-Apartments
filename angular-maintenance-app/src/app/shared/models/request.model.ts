export enum RequestStatus {
  NEW = 'New',
  ASSIGNED = 'Assigned',
  IN_PROGRESS = 'In-Progress',
  RESOLVED = 'Resolved'
}

export interface MaintenanceRequest {
  id: number;
  resident_id: number;
  technician_id: number | null;
  category: string;
  description: string;
  media: string | null;
  status: RequestStatus;
  feedback_rating: number | null;
  created_at: Date;
  selectedTechnicianId?: number; // For UI binding
}

export interface CreateRequestDto {
  resident_id: number;
  category: string;
  description: string;
  media?: string | null;
}

export interface UpdateStatusDto {
  request_id: number;
  status: RequestStatus;
  notes?: string;
}

export interface AssignTechnicianDto {
  request_id: number;
  technician_id: number;
}

