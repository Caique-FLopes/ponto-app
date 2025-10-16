import {CustomDialogProps} from '../../components/molecules/customDialog';

export enum CheckPointDialogModes {
  closed,
  confirmation,
}

export interface CheckPointDialogProps {
  [CheckPointDialogModes.confirmation]: CustomDialogProps;
  [CheckPointDialogModes.closed]: CustomDialogProps;
}

export enum CheckPointSteps {
  Apresentation,
  Recognize,
  Resume,
  Unavaliable,
}

export type CheckPointStepsContent = Record<CheckPointSteps, JSX.Element>;
