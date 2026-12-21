import * as core from '../../core';

export const OwnerListServicesParamsSmbToolType = {
  OwnerListServices: 'owner_list_services',
} as const;

export type OwnerListServicesParamsSmbToolType =
  (typeof OwnerListServicesParamsSmbToolType)[keyof typeof OwnerListServicesParamsSmbToolType];

export const ownerListServicesParamsSmbToolType: core.serialization.Schema<
  any,
  OwnerListServicesParamsSmbToolType
> = core.serialization.stringLiteral('owner_list_services');
