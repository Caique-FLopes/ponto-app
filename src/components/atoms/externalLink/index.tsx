import React from 'react';
import {Linking} from 'react-native';
import {Button, Text} from 'react-native-paper';
import {styles} from './styles';

interface ThemedLinkProps {
  title: string;
  url: string;
}

const ThemedLink: React.FC<ThemedLinkProps> = ({title, url}) => {
  const handleLinkPress = () => {
    Linking.openURL(url);
  };

  return (
    <Button mode="text" onPress={() => handleLinkPress()}>
      <Text style={styles.linkText}>{title}</Text>
    </Button>
  );
};

export default ThemedLink;
