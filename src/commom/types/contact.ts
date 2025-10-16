export interface ContactResponse {
  id: number;
  name: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  person_id: number;
  emails: ContactTypeResponse[];
  phones: ContactTypeResponse[];
  socialMedia: ContactTypeResponse[];
}

interface ContactTypeResponse {
  id: number;
  name: string;
  value: string;
  created_at: string;
  created_by: string;
  updated_at: string;
  updated_by: string;
  deleted_at: string;
  deleted_by: string;
  is_deleted: boolean;
  contact_id: number;
}
