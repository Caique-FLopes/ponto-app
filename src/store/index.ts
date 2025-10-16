import {configureStore} from '@reduxjs/toolkit';
import globalLoadingReducer from './slices/globalLoading';
import authReducer from './slices/auth';
import collaboratorReducer from './slices/collaborator';

export const store = configureStore({
  reducer: {
    globalLoading: globalLoadingReducer,
    auth: authReducer,
    collaborator: collaboratorReducer,
  },
});
