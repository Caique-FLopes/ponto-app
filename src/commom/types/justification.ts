import { CheckPointDTO } from "./checkPoint";

export interface UpdateRequest {
  id: number;
  justification_request_id: number;
  checkpoint_id: number;
  update_type: string;
  new_time: string;
  created_at: string;
  created_by: string;
  updated_at: string | null;
  updated_by: string | null;
  deleted_at: string | null;
  deleted_by: string | null;
  is_deleted: boolean;
}

export interface JustificationRequestResponse {
  id: number;
  collaboratorCpf: string;
  files: string[];
  description: string;
  status: string;
  justification_date: string;
  created_at: string;
  createdBy: string;
  updatedAt: string | null;
  updatedBy: string | null;
  deletedAt: string | null;
  deletedBy: string | null;
  reasoning: ReasoningRequestResponse;
  reasoningId: number;
  isDeleted: boolean;
  updateRequests: UpdateRequest[];
  scope: string
}

export interface ReasoningRequestResponse {
  id: number;
  name: string;
  description: string;
  accountant_code: string;
  created_at: string;
  excused: boolean;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  client_base_id: number;
}

export interface CheckPointUpdateDto {
  checkpoint_id: number | null;
  new_time: string;
  exclude?: boolean
}

export interface JustificationDto {
  collaborator_cpf: string;
  files: string | null;
  description: string;
  justification_date: string;
  status: string;
  reasoning_id: number;
  client_base_id: number;
  checkpoint_updates: CheckPointUpdateDto[];
  scope: string | undefined;
}

export interface MissingCheckPointsDTO {
  monthYear: string;
  baseId: number;
  cpf: string;
}

export interface CheckPoint {
  id: number;
  collaborator_cpf: string;
  time_check_point: string;
  time_zone_check_point: string;
  nsr_register: number | null;
  hash: string | null;
}

export interface JourneyInterval {
  id: number;
  start_time: string;
  end_time: string;
  created_at: string;
  created_by: string;
  updated_at: string | null;
  updated_by: string | null;
  deleted_at: string | null;
  deleted_by: string | null;
  is_deleted: boolean;
  journey_id: number;
  interval_hours: string;
}

export interface CollaboratorMissingCheckPointsResponse {
  name: string;
  cpf: string;
  companyId: number;
  journeyName: string;
  journeyId: number;
  journeyIsGroupedWithStartDate?: boolean;
  journeyChangeTime?: string;
  checkPointsInJourney: CheckPoint[];
  journeyIntervals: string[];
}

export interface MissingCheckPointsResponseDTO {
  day: string;
  weekday: string;
  collaborators: CollaboratorMissingCheckPointsResponse[];
}

export interface AttachmentsDTO {
  fileName: string;
  file: string;
}
