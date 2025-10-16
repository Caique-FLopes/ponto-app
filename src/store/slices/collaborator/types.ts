import {ICollaborator} from '../../../commom/types/collaborator';

export interface CollaboratorState {
  logged: ICollaborator | null;
  list: ICollaborator[];
}
