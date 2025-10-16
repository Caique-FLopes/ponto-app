import {useState} from 'react';
import {useAppSelector} from '../../store/hooks/useAppSelector';

export default function useClientBases() {
  const clientBases = useAppSelector(state => state.auth.clientBases);
  const [textSearch, setTextSearch] = useState<string>('');

  return {
    clientBases,
    textSearch,
    setTextSearch,
  };
}
