import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ownerListServicesParamsSmbToolType } from '../../api/types/OwnerListServicesParamsSmbToolType';

export const OwnerListServicesParamsSmbToolType: core.serialization.Schema<
  OwnerListServicesParamsSmbToolType.Raw,
  ElevenLabs.OwnerListServicesParamsSmbToolType
> = ownerListServicesParamsSmbToolType;

export declare namespace OwnerListServicesParamsSmbToolType {
  export type Raw = 'owner_list_services';
}
