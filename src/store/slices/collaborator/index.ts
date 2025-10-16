import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {initialState} from './constants';
import {ICollaborator} from '../../../commom/types/collaborator';
import {CollaboratorState} from './types';

export const collaboratorSlice = createSlice({
  name: 'collaborator',
  initialState,
  reducers: {
    setLoggedCollaborator: (
      state: CollaboratorState,
      action: PayloadAction<ICollaborator | null>,
    ) => {
      state.logged = action.payload;
    },
  },
});

export const {setLoggedCollaborator} =
  collaboratorSlice.actions;

export default collaboratorSlice.reducer;
