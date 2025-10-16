import React, {useCallback, useState} from 'react';
import useCheckPoint from '../useCheckPoint';
import {CheckPointResumeScreen} from './CheckPointResumeScreen';
import RecognizeScreen from './RecognizeScreen';
import {useAppSelector} from '../../../store/hooks/useAppSelector';
import UnavailableFeature from '../components/UnavailableFeature';
import {CheckPointSteps, CheckPointStepsContent} from '../types';
import CheckPointApresentation from './CheckPointApresentation';
import {useFocusEffect} from '@react-navigation/native';

export default function CheckPointScreen() {
  const {
    checkPointResume,
    checkPointStep,
    handleRecognizedCpf,
    handleCheckPoint,
    setCheckpointStep,
  } = useCheckPoint();

  const roles = useAppSelector(state => state.auth.loggedUser?.roles);
  const isCollector = roles?.includes('collector');
  const gryfoStatus = useAppSelector(
    state => state.collaborator.logged?.integrate_with_gryfo,
  );

  useFocusEffect(
    useCallback(() => {
      if (!isCollector && !gryfoStatus)
        setCheckpointStep(CheckPointSteps.Unavaliable);
    }, [isCollector, gryfoStatus]),
  );

  const checkPointStepsContent: CheckPointStepsContent = {
    [CheckPointSteps.Apresentation]: (
      <CheckPointApresentation setCheckPointStep={setCheckpointStep} />
    ),
    [CheckPointSteps.Recognize]: (
      <RecognizeScreen
        handleCheckPoint={handleCheckPoint}
        handleRecognizedCpf={handleRecognizedCpf}
        setCheckPointStep={setCheckpointStep}
      />
    ),
    [CheckPointSteps.Resume]: (
      <CheckPointResumeScreen
        resume={checkPointResume}
        setCheckPointStep={setCheckpointStep}
      />
    ),
    [CheckPointSteps.Unavaliable]: <UnavailableFeature />,
  };

  return checkPointStepsContent[checkPointStep];
}
