import {useState} from 'react';
import {useNavigation, NavigationProp} from '@react-navigation/native';
import {RootStackParamList} from '../../navigation/navigators';
import Toast from 'react-native-toast-message';
import {APP_ROLE} from '../../commom/constants/roles';
import loginService from '../../services/loginService';
import {
  showGlobalLoading,
  hideGlobalLoading,
} from '../../store/slices/globalLoading';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {setClientBases, setSelectedClientBase} from '../../store/slices/auth';
import {setJwtOnKeychain} from '../../store/slices/auth/thunks';
import {
  getClientBasesByResponse,
  getUserByToken,
} from '../../commom/adapters/auth';
import clientBaseService from '../../services/clientBaseService';
import {LoginDto} from '../../commom/types/auth';

const useLogin = () => {
  const navigation = useNavigation<NavigationProp<RootStackParamList>>();
  const dispatch = useAppDispatch();
  const [formState, setFormState] = useState({
    username: '',
    password: '',
  });

  const handleFormState = (key: keyof typeof formState, value: string) => {
    setFormState(prevState => ({
      ...prevState,
      [key]: value,
    }));
  };

  const handleGetClientBases = async (registers: string[]) => {
    const superAdminRegister = process.env.SUPER_ADMIN_REGISTER || '';
    if (registers.includes(superAdminRegister)) {
      return await clientBaseService.getAll();
    }
    return await clientBaseService.getByRegisters(registers);
  };
  const handleLogin = async () => {
    try {
      dispatch(showGlobalLoading());
      const data: LoginDto = {
        username: formState.username.trim(),
        password: formState.password,
      };

      const {accessToken} = await loginService.login(data);

      dispatch(
        setJwtOnKeychain({
          username: formState.username,
          jwt: accessToken,
        }),
      );
      const {cpf, roles, registers} = getUserByToken(accessToken);

      if (!roles?.some(role => role === APP_ROLE)) {
        dispatch(hideGlobalLoading());
        Toast.show({type: 'error', text1: 'Usuário não autorizado'});
        return;
      }

      const clientBasesResponse = await handleGetClientBases(registers);
      const clientBases = getClientBasesByResponse(clientBasesResponse);
      dispatch(setClientBases(clientBases));

      if (clientBases.length === 1) {
        dispatch(setSelectedClientBase(clientBases[0]));
        navigation.navigate('LoadingResources');

        Toast.show({type: 'success', text1: 'Login realizado com sucesso'});
        return;
      }
      navigation.navigate('ClientBases');
      Toast.show({type: 'success', text1: 'Login realizado com sucesso'});
    } catch (error) {
      Toast.show({type: 'error', text1: 'Usuário e/ou senha inválidos'});
    } finally {
      dispatch(hideGlobalLoading());
    }
  };

  return {
    formState,
    handleFormState,
    handleLogin,
  };
};

export default useLogin;
