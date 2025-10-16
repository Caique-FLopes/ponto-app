import {CheckpointEntity} from '../../domain/checkpoint/entities/CheckpointEntity';
import {CheckPointResponse, ICheckPoint} from '../types/checkPoint';
import {getSplitedDateString} from '../utils/functions';

const formatResponseDateTime = (dateString: string, utc: string): string => {
  const date = new Date(dateString.replace('Z', utc));

  const {year, month, day, hours, minutes, seconds} =
    getSplitedDateString(date);

  return `${hours}:${minutes}:${seconds} - ${day}/${month}/${year}`;
};

export const getCheckPointByResponse = (
  response: CheckPointResponse | CheckpointEntity,
): ICheckPoint => {
  return {
    collaborator_cpf: response.collaborator_cpf,
    time_check_point: response.time_check_point,
    identifier_type: response.identifier_type,
    marking_type: response.marking_type,
    time_zone_check_point: response.time_zone_check_point,
    client_base_id: response.client_base_id,
    loc_latitude: response.loc_latitude,
    loc_longitude: response.loc_longitude,
    loc_speed: response.loc_speed,
    loc_timestamp: response.loc_timestamp,
    recognition_type: response.recognition_type,
    device: response.device,
  };
};
