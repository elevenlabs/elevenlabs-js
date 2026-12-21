import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { listServicesParamsSmbToolType } from '../../api/types/ListServicesParamsSmbToolType';

export const ListServicesParamsSmbToolType: core.serialization.Schema<
  ListServicesParamsSmbToolType.Raw,
  ElevenLabs.ListServicesParamsSmbToolType
> = listServicesParamsSmbToolType;

export declare namespace ListServicesParamsSmbToolType {
  export type Raw = 'list_services';
}
