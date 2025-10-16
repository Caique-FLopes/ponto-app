import React, {useEffect, useState} from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import {hideGlobalLoading} from '../../store/slices/globalLoading';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import {SafeAreaProvider, SafeAreaView} from 'react-native-safe-area-context';
import {createStyles} from './styles';
import {useAppSelector} from '../../store/hooks/useAppSelector';

import {useFocusEffect} from '@react-navigation/native';
import {useAppTheme} from '../../theme/light';
import {Checkbox} from 'react-native-paper';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import SelectInput from '../../components/atoms/selectInput';
import useJustifications from './useJustifications';
import DatePicker from '../../components/atoms/datePicker';
import FormContainer from '../../components/atoms/formContainer';
import ScreenContainer from '../../components/atoms/screenContainer';
import { useSafeAreaInsets } from 'react-native-safe-area-context';


dayjs.extend(isSameOrBefore);
dayjs.extend(utc);
dayjs.extend(customParseFormat);

const JustificationRequestScreen = () => {
  const {
    state,
    handleState,
    fetchReasoning,
    handleJustificationScopeChange,
    onDateChange,
    onIntervalEndChange,
    onIntervalStartChange,
    handleReasonChange,
    handleFilePicker,
    fetchCheckPoints,
    handleRemoveFile,
    postJustificationRequest,
    applyMask,
    generateTitle,
    justificationScopes,
  } = useJustifications();

  const {
    description,
    loading,
    selectedDate,
    selectedIntervalStart,
    selectedIntervalEnd,
    selectedFiles,
    allFormattedCheckPoints,
    allCheckPoints,
    excused,
    selectedReasoning,
    selectedReasonId,
    selectedJustificationScope,
  } = state;

  const dispatch = useAppDispatch();
  const theme = useAppTheme();
  const styles = createStyles(theme);

  const {selectedClientBase} = useAppSelector(state => state.auth);
  const insets = useSafeAreaInsets();

  type Props = {
  children: React.ReactNode;
};

  const ScreenContainer = ({ children }: Props) => {

  return (
    <SafeAreaView
      edges={['top']} // apenas top aqui
      style={{
        flex: 1,
        backgroundColor: '#fff',
        paddingTop: insets.top,
      }}>
      {children}
    </SafeAreaView>
  );
};

const renderSubmitButton = () => {
  if (excused === null || excused === undefined) {
    return (
      <TouchableOpacity
        style={styles.listContainerBottom}
        onPress={() =>
          Alert.alert('Selecione um tipo de justificativa')
        }>
        <Text style={styles.buttonText}>Enviar</Text>
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      style={styles.listContainerBottom}
      onPress={postJustificationRequest}>
      <Text style={styles.buttonText}>Enviar</Text>
    </TouchableOpacity>
  );
};

  useFocusEffect(
    React.useCallback(() => {
      fetchReasoning(selectedClientBase ? selectedClientBase.id : 0);
    }, []),
  );

  useEffect(() => {
    handleState({loading: false});
    dispatch(hideGlobalLoading());
  }, [allCheckPoints]);

  useEffect(() => {
    if (
      selectedJustificationScope === 'SPECIFIC_CHECKPOINTS' ||
      selectedJustificationScope === 'REMOVE_CHECKPOINT'
    ) {
      fetchCheckPoints();
    }
  }, [selectedDate, selectedJustificationScope]);

  const Item = ({item, index}: {item: string; index: number}) => {
    const [inputValue, setInputValue] = useState<string>(
      allFormattedCheckPoints[index]?.new_time || '',
    );
    const [isFocused, setIsFocused] = useState<boolean>(false);

    const handleChangeText = (text: string) => {
      const maskedText = applyMask(text);
      setInputValue(maskedText);
    };
    const handleBlur = () => {
      const updatedCheckpoints = [...allFormattedCheckPoints];
      updatedCheckpoints[index] = {
        ...updatedCheckpoints[index],
        new_time: inputValue,
      };
      handleState({allFormattedCheckPoints: updatedCheckpoints});
      setIsFocused(false);
    };
    const handleFocus = () => {
      setIsFocused(true);
    };

    return (
      <View>
        <Text style={styles.text}>{generateTitle(index)}</Text>
        <TextInput
          style={styles.input}
          placeholder="HH:MM"
          keyboardType="numeric"
          maxLength={5}
          value={inputValue}
          onChangeText={handleChangeText}
          onBlur={handleBlur}
          onFocus={handleFocus}
        />
      </View>
    );
  };

  const RemoveItemsList = ({item, index}: {item: string; index: number}) => {
    const [inputValue, setInputValue] = useState<string>(
      allCheckPoints[index]?.new_time || '',
    );
    const [isFocused, setIsFocused] = useState<boolean>(false);
    const [isExcluded, setIsExcluded] = useState<boolean>(
      allCheckPoints[index]?.exclude || false,
    );

    const handleChangeText = (text: string) => {
      const maskedText = applyMask(text);
      setInputValue(maskedText);
    };

    const handleBlur = () => {
      const updatedCheckpoints = [...allCheckPoints];
      updatedCheckpoints[index] = {
        ...updatedCheckpoints[index],
        new_time: inputValue,
      };
      handleState({allCheckPoints: updatedCheckpoints});
      setIsFocused(false);
    };

    const handleFocus = () => {
      setIsFocused(true);
    };

    const handleCheckboxChange = () => {
      const updatedCheckpoints = [...allCheckPoints];
      updatedCheckpoints[index] = {
        ...updatedCheckpoints[index],
        exclude: !isExcluded,
      };
      handleState({allCheckPoints: updatedCheckpoints});
      setIsExcluded(!isExcluded);
    };

    return (
      <View>
        <Text style={styles.text}>{generateTitle(index)}</Text>
        <TextInput
          editable={false}
          style={styles.inputRemove}
          placeholder="HH:MM"
          keyboardType="numeric"
          maxLength={5}
          value={inputValue}
          onChangeText={handleChangeText}
          onBlur={handleBlur}
          onFocus={handleFocus}
        />
        <View style={styles.groupRemove}>
          <Checkbox
            status={isExcluded ? 'checked' : 'unchecked'}
            onPress={handleCheckboxChange}
          />
          <Text style={{color: 'black'}}>Excluir Ponto</Text>
        </View>
      </View>
    );
  };

  return (
    <ScreenContainer>
      <View style={styles.listContainerTitle}>
        <Text style={styles.titleList}>Formulário de Justificativa</Text>
      </View>
      <ScrollView
        contentContainerStyle={{flexGrow: 1}}
        style={styles.listScrollContainer}>
        <SelectInput
          options={selectedReasoning.map(item => ({
            label: item.name,
            value: item.id.toString(),
          }))}
          selectedValue={selectedReasonId?.toString() ?? null}
          onValueChange={value => handleReasonChange(Number(value))}
          placeholder="Selecione o tipo de justificativa"
          label="Tipo de justificativa:"
        />
        {selectedReasonId && (
          <>
            <SelectInput
              options={justificationScopes.map(item => ({
                label: item.name,
                value: item.type,
              }))}
              selectedValue={selectedJustificationScope ?? null}
              onValueChange={value => handleJustificationScopeChange(value)}
              placeholder="Selecione o escopo da justificativa"
              label="Escopo da justificativa"
            />
            <Text style={styles.text}>Descrição:</Text>
            <TextInput
              style={styles.input}
              placeholder="Descreva sua justificativa"
              value={description}
              onChangeText={newDescription =>
                handleState({description: newDescription})
              }
              multiline
            />
          </>
        )}

        {selectedJustificationScope === 'WHOLE_DAY' && (
          <DatePicker
            value={selectedDate}
            onChange={onDateChange}
            label="Data a Justificar:"
          />
        )}
        {selectedJustificationScope === 'MULTIPLE_DAYS' && (
          <>
            <DatePicker
              value={selectedIntervalStart}
              onChange={onIntervalStartChange}
              label="Data de Inicio do Intervalo:"
            />

            <DatePicker
              value={selectedIntervalEnd}
              onChange={onIntervalEndChange}
              label="Data de Fim do Intervalo:"
            />
          </>
        )}
        {selectedJustificationScope === 'SPECIFIC_CHECKPOINTS' && (
          <>
            <DatePicker
              value={selectedDate}
              onChange={onDateChange}
              label="Data a Justificar:"
            />

            {loading ? (
              <View />
            ) : (
              allFormattedCheckPoints.map((item: any, index: number) => (
                <Item key={index} item={item.new_time} index={index} />
              ))
            )}

            <TouchableOpacity
              onPress={() => {
                handleState({
                  allFormattedCheckPoints: [
                    ...allFormattedCheckPoints,
                    ...(allCheckPoints.length % 2 === 0
                      ? [
                          {checkpoint_id: null, new_time: ''},
                          {checkpoint_id: null, new_time: ''},
                        ]
                      : [{checkpoint_id: null, new_time: ''}]),
                  ],
                });
              }}>
              <Text style={{color: 'black'}}>Adicionar Campo</Text>
            </TouchableOpacity>
          </>
        )}
        {selectedJustificationScope === 'REMOVE_CHECKPOINT' && (
          <>
            <DatePicker
              value={selectedDate}
              onChange={onDateChange}
              label="Data a Justificar:"
            />

            {loading ? (
              <View />
            ) : (
              allCheckPoints.map((item: any, index: number) => (
                <RemoveItemsList
                  key={index}
                  item={item.new_time}
                  index={index}
                />
              ))
            )}
          </>
        )}

        {excused === null ||
          (excused === undefined && (
            <>
              <Text style={styles.textAlert}>
                Escolha um tipo de justificativa para prosseguir
              </Text>
            </>
          ))}
        {selectedReasonId && (
          <>
            <TouchableOpacity style={styles.button} onPress={handleFilePicker}>
              <Text style={styles.buttonText}>Anexar Arquivos</Text>
            </TouchableOpacity>

            {selectedFiles && (
              <View
                style={{
                  flexDirection: 'column',
                  marginTop: 10,
                  marginBottom: 10,
                }}>
                <Text style={{color: 'blue', marginBottom: 10}}>
                  Arquivo selecionado:
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    marginBottom: 10,
                  }}>
                  <Text style={{color: 'blue', marginRight: 10}}>
                    {selectedFiles.name}
                  </Text>
                  <TouchableOpacity onPress={handleRemoveFile}>
                    <Text style={{color: 'red'}}>Remover</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          </>
        )}
      </ScrollView>
      <View style={{ paddingBottom: insets.bottom + 16 }}>
        {renderSubmitButton()}
      </View>
    </ScreenContainer>
  );
};

export default JustificationRequestScreen;
