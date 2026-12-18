import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  listHolidaysParamsRequest,
  listHolidaysParamsResponse,
} from '../../api/types/ListHolidaysParams';
import type { ListHolidaysParamsSmbToolType } from './ListHolidaysParamsSmbToolType';

export const ListHolidaysParams: core.serialization.Schema<
  ListHolidaysParams.Raw,
  ElevenLabs.ListHolidaysParams
> = listHolidaysParamsResponse;

export declare namespace ListHolidaysParams {
  export interface Raw {
    smb_tool_type?: ListHolidaysParamsSmbToolType.Raw | null;
  }
}
