import * as core from '../../core';

export const ListLocationsParamsSmbToolType = {
  ListLocations: 'list_locations',
} as const;

export type ListLocationsParamsSmbToolType =
  (typeof ListLocationsParamsSmbToolType)[keyof typeof ListLocationsParamsSmbToolType];

export const listLocationsParamsSmbToolType: core.serialization.Schema<
  any,
  ListLocationsParamsSmbToolType
> = core.serialization.stringLiteral('list_locations');
