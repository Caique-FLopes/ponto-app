import { DocumentPickerResponse } from 'react-native-document-picker';
import {CheckPointUpdateDto, ReasoningRequestResponse} from '../../commom/types/justification';

export interface JustificationState {
  loading: boolean;
  selectedDate: Date;
  selectedReasoning: ReasoningRequestResponse[];
  description: string;
  selectedIntervalStart: Date;
  selectedIntervalEnd: Date;
  selectedFiles: DocumentPickerResponse | undefined;
  allFormattedCheckPoints: CheckPointUpdateDto[];
  allCheckPoints: CheckPointUpdateDto[];
  excused: boolean | undefined;
  selectedReasonId: number | undefined;
  selectedJustificationScope: string | undefined;
}