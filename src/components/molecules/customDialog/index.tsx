import React, {ReactNode} from 'react';
import {Button, Dialog, Portal, Text} from 'react-native-paper';
import {getStyles} from './styles';

export interface CustomDialogProps {
  visible: boolean;
  content: ReactNode;
  title?: string;
  onClose: () => void;
  onCancel?: () => void;
  cancelButtonText?: string;
  onConfirm?: () => void;
  confirmButtonText?: string;
}

const CustomDialog: React.FC<CustomDialogProps> = ({
  visible,
  title,
  content,
  onClose,
  onCancel,
  cancelButtonText,
  onConfirm,
  confirmButtonText,
}) => {
  const styles = getStyles();
  return (
    <Portal>
      <Dialog visible={visible} style={styles.dialog} onDismiss={onClose}>
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.Content>
          {typeof content === 'string' ? (
            <Text variant="bodyLarge">{content}</Text>
          ) : (
            content
          )}
        </Dialog.Content>
        {Boolean(onCancel !== undefined || onConfirm !== undefined) && (
          <Dialog.Actions>
            {onCancel && (
              <Button mode="text" onPress={onCancel}>
                {cancelButtonText || 'CANCELAR'}
              </Button>
            )}
            {onConfirm && (
              <Button mode="text" onPress={onConfirm}>
                {confirmButtonText || 'CONFIRMAR'}
              </Button>
            )}
          </Dialog.Actions>
        )}
      </Dialog>
    </Portal>
  );
};

export default CustomDialog;
