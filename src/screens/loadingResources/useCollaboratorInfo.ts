import collaboratorService from '../../services/collaboratorService';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {setLoggedCollaborator} from '../../store/slices/collaborator';
import {
  showGlobalLoading,
  hideGlobalLoading,
} from '../../store/slices/globalLoading';

const useCollaboratorInfo = () => {
  const {loggedUser, selectedClientBase} = useAppSelector(state => state.auth);
  const dispatch = useAppDispatch();

  const fetchCollaborator = async () => {
    if (!loggedUser || !selectedClientBase) {
      throw new Error();
    }
    try {
      const loggedCollaborator = await collaboratorService.getByCpf(
        selectedClientBase.id,
        loggedUser.cpf,
      );

      if (loggedCollaborator) {
        dispatch(setLoggedCollaborator(loggedCollaborator));
        return loggedCollaborator;
      }
    } catch (fetchError) {
      if (fetchError instanceof Error && 'response' in fetchError) {
        const axiosError = fetchError as {response?: {status: number}};

        if (axiosError.response?.status === 404) {
          dispatch(setLoggedCollaborator(null));
        }
      }
    }
  };

  return {
    fetchCollaborator,
  };
};

export default useCollaboratorInfo;
