import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listHolidaysParamsSmbToolType } from '../../api/types/ListHolidaysParamsSmbToolType';

export const ListHolidaysParamsSmbToolType: core.serialization.Schema<
  ListHolidaysParamsSmbToolType.Raw,
  ElevenLabs.ListHolidaysParamsSmbToolType
> = listHolidaysParamsSmbToolType;

export declare namespace ListHolidaysParamsSmbToolType {
  export type Raw = 'list_holidays';
}
