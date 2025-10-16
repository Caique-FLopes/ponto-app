export interface ClientBaseResponse {
  id: number;
  name: string;
  register: string;
  created_at: string;
  created_by: string;
  updated_at: null;
  updated_by: null;
  deleted_at: null;
  deleted_by: null;
  is_deleted: boolean;
}

export interface IClientBase {
  id: number;
  name: string;
  register: string;
  isDeleted: boolean;
}