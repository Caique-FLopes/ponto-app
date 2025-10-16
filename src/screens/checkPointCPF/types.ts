import { CustomDialogProps } from "../../components/molecules/customDialog";

export enum CheckPointDialogModes {
  closed,
  confirmation,
  resume,
}

export interface CheckPointDialogProps {
  [CheckPointDialogModes.confirmation]: CustomDialogProps
  [CheckPointDialogModes.resume]: CustomDialogProps
  [CheckPointDialogModes.closed]: CustomDialogProps
}