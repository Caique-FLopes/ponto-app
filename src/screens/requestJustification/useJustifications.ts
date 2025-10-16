import {useState} from 'react';
import {JustificationState} from './types';
import justificationService from '../../services/justificationService';
import Toast from 'react-native-toast-message';
import {
  hideGlobalLoading,
  showGlobalLoading,
} from '../../store/slices/globalLoading';
import {useAppDispatch} from '../../store/hooks/useAppDispatch';
import dayjs from 'dayjs';
import {
  CheckPointUpdateDto,
  JustificationDto,
  MissingCheckPointsResponseDTO,
} from '../../commom/types/justification';
import DocumentPicker from 'react-native-document-picker';
import {Alert} from 'react-native';
import {useAppSelector} from '../../store/hooks/useAppSelector';
import {
  formatDate,
  formatDateMissing,
  formatMonthYear,
  formatTime,
} from './formatUtils';
import RNFS from 'react-native-fs';

const initialState: JustificationState = {
  loading: false,
  selectedDate: new Date(),
  selectedReasoning: [],
  description: '',
  selectedIntervalStart: new Date(),
  selectedIntervalEnd: new Date(),
  selectedFiles: undefined,
  allFormattedCheckPoints: [],
  allCheckPoints: [],
  excused: undefined,
  selectedReasonId: undefined,
  selectedJustificationScope: undefined,
};

const justificationScopes = [
  {name: 'Justificativa de um Dia', type: 'WHOLE_DAY'},
  {name: 'Justificativa para Mais de Um Dia', type: 'MULTIPLE_DAYS'},
  {
    name: 'Justificativa de Marcações Específicas',
    type: 'SPECIFIC_CHECKPOINTS',
  },
  {name: 'Remover Pontos', type: 'REMOVE_CHECKPOINT'},
];

const useJustifications = () => {
  const dispatch = useAppDispatch();
  const {loggedUser, selectedClientBase} = useAppSelector(state => state.auth);

  const [state, setState] = useState<JustificationState>(initialState);

  const handleState = (changes: Partial<JustificationState>) => {
    setState(prev => ({...prev, ...changes}));
  };

  const handleReasonChange = (selectedId: number) => {
    handleState({selectedReasonId: selectedId});
    const selected = state.selectedReasoning.find(
      item => item.id === selectedId,
    );
    handleState({excused: selected ? selected.excused : undefined});
  };

  const handleJustificationScopeChange = (type: string) => {
    handleState({selectedJustificationScope: type});
  };

  const onDateChange = (selectedDate: Date | undefined) => {
    if (selectedDate) {
      handleState({selectedDate});
    }
  };

  const onIntervalEndChange = (selectedIntervalEnd: Date | undefined) => {
    if (selectedIntervalEnd) {
      handleState({selectedIntervalEnd});
    }
  };

  const onIntervalStartChange = (selectedIntervalStart: Date | undefined) => {
    if (selectedIntervalStart) {
      handleState({selectedIntervalStart});
    }
  };

  const fetchReasoning = async (id: number) => {
    dispatch(showGlobalLoading());
    try {
      const result = await justificationService.getReasoning(id);
      handleState({selectedReasoning: result});
    } catch (err) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível buscar os tipos de solicitação',
      });
    } finally {
      dispatch(hideGlobalLoading());
    }
  };

  const applyMask = (text: string) => {
    const numbersOnly = text.replace(/\D/g, '');
    if (numbersOnly.length <= 2) {
      return numbersOnly;
    } else if (numbersOnly.length <= 4) {
      return `${numbersOnly.slice(0, 2)}:${numbersOnly.slice(2, 4)}`;
    }
    return numbersOnly.slice(0, 5);
  };

  function mapJourneyWithNewTime(
    journeyTimes: string[],
    baseDate: string,
    limit?: number,
    checkpointIds?: any[],
  ) {
    const timesToUse = limit ? journeyTimes.slice(0, limit) : journeyTimes;
    return timesToUse.map((timeISO: string, index: number) => {
      const time = dayjs.utc(timeISO).format('HH:mm:ss');
      const newTime = dayjs.utc(`${baseDate}T${time}`).toISOString();
      return {
        checkpoint_id: checkpointIds?.[index]?.id ?? null,
        new_time: newTime,
      };
    });
  }

  function mapExpectedTimes(expectedTimes: string[]) {
    return expectedTimes.map((expectedTime: string) => {
      return {
        checkpoint_id: null,
        new_time: expectedTime,
      };
    });
  }

  function findJustificationWithScheduleMarkings(requests: any[]) {
    return requests.find(request => {
      return (
        Array.isArray(request.collaborators[0]?.journeyIntervals) &&
        request.collaborators[0]?.journeyIntervals.length > 0
      );
    });
  }

  function findJustificationForDate(
    justificationList: MissingCheckPointsResponseDTO[],
    targetDate: string,
  ) {
    const target = dayjs(targetDate, 'YYYY-MM-DD');
    return justificationList.find(request => {
      const requestDate = dayjs(request.day, 'YYYY-MM-DD');
      return requestDate.isSame(target, 'day');
    });
  }

  const handleFilePicker = async () => {
    try {
      if (state.selectedFiles) {
        Alert.alert('Você pode selecionar no máximo 1 arquivo.');
        return;
      }

      const result = await DocumentPicker.pick({
        type: [DocumentPicker.types.pdf, DocumentPicker.types.images],
        allowMultiSelection: false,
      });
      const selectedFile = result[0];
      const fileSizeInMB = (selectedFile?.size ?? 0) / 1000000;
      if (fileSizeInMB > 10) {
        Alert.alert(
          'O arquivo selecionado é muito grande. O tamanho máximo permitido é 10MB.',
        );
        return;
      }
      handleState({selectedFiles: selectedFile});
    } catch (error) {
      if (!DocumentPicker.isCancel(error)) {
        Alert.alert('Erro ao selecionar o arquivo.');
      }
    }
  };

  const handleRemoveFile = () => {
    handleState({selectedFiles: undefined});
  };

  const generateTitle = (index: number) => {
    const entryOrExit = index % 2 === 0 ? 'Entrada' : 'Saida';
    const number = Math.floor(index / 2) + 1;
    return `${number}º ${entryOrExit}`;
  };

  const fetchJourney = async (monthYear: string, days?: string[]) => {
    try {
      return await justificationService.postMissingCheckPoint({
        monthYear: monthYear,
        baseId: selectedClientBase?.id ?? 0,
        cpf: loggedUser?.cpf ?? '',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível buscar a jornada',
      });
    }
  };

  const fetchCheckPoints = async () => {
    dispatch(showGlobalLoading());
    handleState({loading: true});
    try {
      const missingCheckPoints =
        await justificationService.postMissingCheckPoint({
          monthYear: formatMonthYear(state.selectedDate),
          baseId: selectedClientBase?.id ?? 0,
          cpf: loggedUser?.cpf ?? '',
        });

      const matchedCheckPoint = missingCheckPoints.find(
        item => item.day === formatDateMissing(state.selectedDate),
      );

      const formattedCheckPoints: CheckPointUpdateDto[] =
        matchedCheckPoint?.collaborators[0].checkPointsInJourney.map(item => ({
          checkpoint_id: item.id,
          new_time: formatTime(item.time_check_point),
        })) || [];

      handleState({allCheckPoints: formattedCheckPoints});

      let checkPointsFormatted: {
        checkpoint_id: number | null;
        new_time: string;
      }[] =
        matchedCheckPoint?.collaborators[0].checkPointsInJourney.map(item => ({
          checkpoint_id: item.id,
          new_time: formatTime(item.time_check_point),
        })) || [];

      const totalIntervals =
        matchedCheckPoint?.collaborators?.flatMap(chp => chp.journeyIntervals)
          ?.length ?? 2;
      while (checkPointsFormatted.length < totalIntervals) {
        checkPointsFormatted.push({checkpoint_id: null, new_time: ''});
      }
      if (checkPointsFormatted.length % 2 !== 0) {
        checkPointsFormatted.push({checkpoint_id: null, new_time: ''});
      }
      handleState({allFormattedCheckPoints: checkPointsFormatted});
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível buscar os postos do dia selecionado',
      });
    }
  };

  const getCheckpointUpdates = async (
    date: Date,
    startInterval?: Date,
    endInterval?: Date,
  ) => {
    switch (state.selectedJustificationScope) {
      case 'WHOLE_DAY':
        const justificationWholeDay = await fetchJourney(formatMonthYear(date));
        const selectedDate = formatDate(date);
        const [day, month, year] = selectedDate.split('/');
        const baseDate = `${year}-${month}-${day}`;
        const justificationForDay = findJustificationForDate(
          justificationWholeDay ?? [],
          baseDate,
        );

        if (
          justificationForDay &&
          justificationForDay.collaborators[0]?.journeyIntervals.length > 0
        ) {
          return mapExpectedTimes(
            justificationForDay.collaborators[0]?.journeyIntervals,
          );
        } else {
          const foundJustification = findJustificationWithScheduleMarkings(
            justificationWholeDay ?? [],
          );

          if (foundJustification) {
            if (
              (foundJustification.collaborators[0]?.changeTime &&
                foundJustification.collaborators[0]
                  ?.journeyIsGroupedWithStartDate) ||
              !foundJustification.collaborators[0]?.changeTime
            ) {
              return mapJourneyWithNewTime(
                foundJustification.collaborators[0]?.journeyIntervals,
                baseDate,
                2,
              );
            } else {
              const previousDay = dayjs(baseDate, 'DD-MM-YYYY')
                .subtract(1, 'day')
                .format('DD-MM-YYYY');
              return mapJourneyWithNewTime(
                foundJustification.collaborators[0]?.journeyIntervals,
                previousDay,
                2,
              );
            }
          } else {
            const fixedTimes = [
              '2025-01-01T12:00:00.000Z',
              '2025-01-01T12:10:00.000Z',
            ];
            return mapJourneyWithNewTime(fixedTimes, baseDate, 2);
          }
        }

      case 'MULTIPLE_DAYS':
        let selectedStartDate;
        let selectedEndDate;

        if (startInterval) {
          selectedStartDate = formatDate(startInterval);
        }

        if (endInterval) {
          selectedEndDate = formatDate(endInterval);
        }

        const dateArray: dayjs.Dayjs[] = [];

        if (selectedStartDate && selectedEndDate && startInterval) {
          const justificationMultipleDay = await fetchJourney(
            formatMonthYear(startInterval),
          );

          const [startDay, startMonth, startYear] =
            selectedStartDate?.split('/');
          const [endDay, endMonth, endYear] = selectedEndDate?.split('/');

          if (startMonth !== endMonth) {
            return;
          }

          for (
            let currentDate = dayjs(selectedStartDate, 'DD/MM/YYYY');
            currentDate.isSameOrBefore(dayjs(selectedEndDate, 'DD/MM/YYYY'));
            currentDate = currentDate.add(1, 'day')
          ) {
            dateArray.push(currentDate);
          }

          const results = dateArray.flatMap(currentDay => {
            const baseDate = currentDay.format('YYYY-MM-DD');
            const justificationForDay = findJustificationForDate(
              justificationMultipleDay ?? [],
              baseDate,
            );

            if (
              justificationForDay &&
              justificationForDay.collaborators[0]?.journeyIntervals.length > 0
            ) {
              return mapExpectedTimes(
                justificationForDay.collaborators[0]?.journeyIntervals,
              );
            } else {
              const foundJustification = findJustificationWithScheduleMarkings(
                justificationMultipleDay ?? [],
              );
              if (foundJustification) {
                if (
                  (foundJustification.collaborators[0]?.changeTime &&
                    foundJustification.collaborators[0]
                      ?.journeyIsGroupedWithStartDate) ||
                  !foundJustification.collaborators[0]?.changeTime
                ) {
                  return mapJourneyWithNewTime(
                    foundJustification.collaborators[0]?.journeyIntervals,
                    baseDate,
                    2,
                  );
                } else {
                  const previousDay = dayjs(baseDate, 'YYYY-MM-DD')
                    .subtract(1, 'day')
                    .format('YYYY-MM-DD');

                  return mapJourneyWithNewTime(
                    foundJustification.collaborators[0]?.journeyIntervals,
                    previousDay,
                    2,
                  );
                }
              } else {
                const fixedTimes = [
                  '2025-01-01T12:00:00.000Z',
                  '2025-01-01T12:10:00.000Z',
                ];
                return mapJourneyWithNewTime(fixedTimes, baseDate, 2);
              }
            }
          });
          return results;
        }

      case 'SPECIFIC_CHECKPOINTS':
        const justificationSpecificDay = await fetchJourney(
          formatMonthYear(date),
        );
        const selectedSpecificDate = formatDate(date);
        const [specificDay, specificMonth, specificYear] =
          selectedSpecificDate.split('/');
        const specificBaseDate = `${specificYear}-${specificMonth}-${specificDay}`;

        const justificationForSpecificDay = findJustificationForDate(
          justificationSpecificDay ?? [],
          specificBaseDate,
        );

        const changeTime =
          justificationForSpecificDay?.collaborators[0]?.journeyChangeTime;
        const journeyIsGroupedWithStartDate =
          justificationForSpecificDay?.collaborators[0]
            ?.journeyIsGroupedWithStartDate;
        const symbolicDate = dayjs.utc('2025-01-01');
        const isoTimes = state.allFormattedCheckPoints
          .map(checkPoint => {
            if (!checkPoint.new_time) return '';
            const [hours, minutes] = checkPoint.new_time.split(':');
            return symbolicDate
              .set('hour', parseInt(hours))
              .set('minute', parseInt(minutes))
              .set('second', 0)
              .set('millisecond', 0)
              .toISOString();
          })
          .filter(isoTime => isoTime !== '');

        if (changeTime) {
          if (journeyIsGroupedWithStartDate) {
            let mappedCheckpoints = mapJourneyWithNewTime(
              isoTimes,
              specificBaseDate,
              undefined,
              justificationForSpecificDay.collaborators[0]
                ?.checkPointsInJourney,
            );

            const [changeHours, changeMinutes] = changeTime
              .split(':')
              .map(Number);

            mappedCheckpoints = mappedCheckpoints.map(item => {
              const current = dayjs.utc(item.new_time);
              const itemTime = current.hour() * 60 + current.minute();
              const changeTimeInMinutes = changeHours * 60 + changeMinutes;

              if (itemTime < changeTimeInMinutes) {
                const updatedTime = current.add(1, 'day');
                return {
                  ...item,
                  new_time: updatedTime.toISOString(),
                };
              }

              return item;
            });

            return mappedCheckpoints;
          } else {
            const previousDay = dayjs(specificBaseDate)
              .subtract(1, 'day')
              .format('YYYY-MM-DD');
            let mappedCheckpoints = mapJourneyWithNewTime(
              isoTimes,
              previousDay,
              undefined,
              justificationForSpecificDay.collaborators[0]
                ?.checkPointsInJourney,
            );
            const [changeHours, changeMinutes] = changeTime
              .split(':')
              .map(Number);

            mappedCheckpoints = mappedCheckpoints.map(item => {
              const current = dayjs.utc(item.new_time);
              const itemTime = current.hour() * 60 + current.minute();
              const changeTimeInMinutes = changeHours * 60 + changeMinutes;

              if (itemTime < changeTimeInMinutes) {
                const updatedTime = current.add(1, 'day');
                return {
                  ...item,
                  new_time: updatedTime.toISOString(),
                };
              }

              return item;
            });
            return mappedCheckpoints;
          }
        } else {
          return mapJourneyWithNewTime(
            isoTimes,
            specificBaseDate,
            undefined,
            justificationForSpecificDay?.collaborators[0]?.checkPointsInJourney,
          );
        }

      case 'REMOVE_CHECKPOINT':
        let allFormattedRemoveCheckPoints = state.allCheckPoints;

        allFormattedRemoveCheckPoints = allFormattedRemoveCheckPoints.filter(
          checkpoint => checkpoint.exclude === true,
        );

        allFormattedRemoveCheckPoints = allFormattedRemoveCheckPoints.map(
          checkpoint => {
            delete checkpoint.exclude;

            if (checkpoint.new_time && checkpoint.new_time !== '') {
              const newDate = new Date(date);
              const [hour, minute] = checkpoint.new_time.split(':');
              newDate.setHours(parseInt(hour, 10), parseInt(minute, 10), 0, 0);
              checkpoint.new_time = newDate.toISOString();
            }

            return checkpoint;
          },
        );

        const selectedReoveDate = formatDate(date);
        const [removeDay, removeMonth, removeYear] =
          selectedReoveDate.split('/');
        const RemoveBaseDate = `${removeYear}-${removeMonth}-${removeDay}`;

        const justificationRemove = await fetchJourney(formatMonthYear(date));

        const justificationForRemoveDay = findJustificationForDate(
          justificationRemove ?? [],
          RemoveBaseDate,
        );

        const isChangeTime =
          justificationForRemoveDay?.collaborators[0].journeyChangeTime;
        const isGroupedWithStartDate =
          justificationForRemoveDay?.collaborators[0]
            .journeyIsGroupedWithStartDate;

        if (isChangeTime) {
          const [changeHourStr, changeMinuteStr] = isChangeTime.split(':');
          const changeHour = parseInt(changeHourStr, 10);
          const changeMinute = parseInt(changeMinuteStr, 10);

          if (isGroupedWithStartDate) {
            allFormattedRemoveCheckPoints = allFormattedRemoveCheckPoints.map(
              item => {
                const itemDate = new Date(item.new_time);
                const itemHours = itemDate.getHours();
                const itemMinutes = itemDate.getMinutes();

                if (
                  itemHours < changeHour ||
                  (itemHours === changeHour && itemMinutes < changeMinute)
                ) {
                  itemDate.setDate(itemDate.getDate() + 1);
                  return {
                    ...item,
                    new_time: itemDate.toISOString(),
                  };
                }

                return item;
              },
            );
          } else {
            allFormattedRemoveCheckPoints = allFormattedRemoveCheckPoints.map(
              item => {
                const itemDate = new Date(item.new_time);
                const itemHours = itemDate.getHours();
                const itemMinutes = itemDate.getMinutes();

                if (
                  itemHours > changeHour ||
                  (itemHours === changeHour && itemMinutes > changeMinute)
                ) {
                  itemDate.setDate(itemDate.getDate() - 1);
                  return {
                    ...item,
                    new_time: itemDate.toISOString(),
                  };
                }

                return item;
              },
            );
          }
        }

        return allFormattedRemoveCheckPoints;
    }
  };

  const postJustificationRequest = async () => {
    dispatch(showGlobalLoading());
    try {
      const getFileBlobURL = async () => {
        if (state.selectedFiles?.uri) {
          const base64Data = await RNFS.readFile(
            state.selectedFiles.uri,
            'base64',
          );
          return await justificationService.postAttachments({
            fileName: state.selectedFiles.name ?? '',
            file: base64Data,
          });
        }
        return null;
      };

      const fileBlobURL = await getFileBlobURL();

      const checkpointUpdates = await getCheckpointUpdates(
        state.selectedDate,
        state.selectedIntervalStart,
        state.selectedIntervalEnd,
      );

      const data: JustificationDto = {
        client_base_id: selectedClientBase?.id ?? 0,
        collaborator_cpf: loggedUser?.cpf ?? '',
        description: state.description,
        justification_date:
          state.selectedJustificationScope === 'MULTIPLE_DAYS'
            ? state.selectedIntervalStart.toISOString()
            : state.selectedDate.toISOString(),
        status: 'PENDING',
        files: fileBlobURL,
        reasoning_id: state.selectedReasonId ?? 0,
        scope: state.selectedJustificationScope,
        checkpoint_updates: checkpointUpdates ?? [],
      };

      const hasInvalidNewTime = data.checkpoint_updates?.some(
        checkpoint => !checkpoint.new_time || checkpoint.new_time === '',
      );

      if (hasInvalidNewTime) {
        Toast.show({
          type: 'error',
          text1: 'Por favor, preencha todos os horários necessários',
        });
        handleState({selectedDate: new Date()});
        return;
      }

      const result = await justificationService.postJustificationRequest(data);

      handleState({excused: undefined});
      handleState({selectedReasonId: undefined});
      handleState({description: ''});
      handleState({selectedJustificationScope: undefined});
      handleState({selectedIntervalStart: new Date()});
      handleState({selectedIntervalEnd: new Date()});
      handleState({selectedDate: new Date()});
      handleState({selectedFiles: undefined});
      Toast.show({
        type: 'success',
        text1: 'Solicitação enviada',
      });
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Não foi possível enviar a solicitação',
      });
    } finally {
      dispatch(hideGlobalLoading());
    }
  };

  return {
    applyMask,
    state,
    handleState,
    fetchReasoning,
    mapJourneyWithNewTime,
    mapExpectedTimes,
    findJustificationWithScheduleMarkings,
    findJustificationForDate,
    justificationScopes,
    generateTitle,
    handleReasonChange,
    handleJustificationScopeChange,
    onDateChange,
    onIntervalEndChange,
    onIntervalStartChange,
    handleFilePicker,
    handleRemoveFile,
    fetchCheckPoints,
    postJustificationRequest,
  };
};

export default useJustifications;
