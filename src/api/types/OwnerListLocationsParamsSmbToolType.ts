import * as core from '../../core';

export const OwnerListLocationsParamsSmbToolType = {
  OwnerListLocations: 'owner_list_locations',
} as const;

export type OwnerListLocationsParamsSmbToolType =
  (typeof OwnerListLocationsParamsSmbToolType)[keyof typeof OwnerListLocationsParamsSmbToolType];

export const ownerListLocationsParamsSmbToolType: core.serialization.Schema<
  any,
  OwnerListLocationsParamsSmbToolType
> = core.serialization.stringLiteral('owner_list_locations');
