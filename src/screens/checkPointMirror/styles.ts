import {StyleSheet} from 'react-native';
import collaboratorService from '../../services/collaboratorService';
import theme from '../../theme/light';

export const styles = StyleSheet.create({
  titles: {
    fontWeight: 'semibold',
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  item: {
    backgroundColor: '#fff',
    padding: 20,
    marginVertical: 8,
    marginHorizontal: 16,
    borderRadius: 10,
    elevation: 2,
    alignSelf: 'flex-start',
  },
  separator: {
    height: 2,
    width: '100%',
  },
  sectionInfosDay: {
    backgroundColor: '#fff',
    padding: 20,
  },
  sectionChekPoint: {
    flex: 1,
    backgroundColor: '#fff',
    flexDirection: 'row',
    paddingVertical: 8,
    padding: 16,
    gap: 8,
  },
  chekPointItem: {
    paddingVertical: 16,
    paddingHorizontal: 8,
    backgroundColor: theme.colors.primary,
    borderRadius: 20,
    color: theme.colors.textPrimary,
  },
  separatorItem: {
    height: 1,
    width: '100%',
    backgroundColor: '#ccc',
  },
  sectionTotalsDay: {
    padding: 20,
    backgroundColor: '#fff',
  },
  sectionTotalsMonth: {
    padding: 20,
    backgroundColor: '#fff',
  },
  totalTitle: {
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 8,
    color: '#333',
  },
  totalItem: {
    fontSize: 14,
    marginBottom: 4,
    color: '#555',
  },
  extraTotalsContainer: {
    marginTop: 12,
  },
  containerContracts: {
    padding: 8,
  },
});
