import * as core from '../../core';

export const ListServicesParamsSmbToolType = {
  ListServices: 'list_services',
} as const;

export type ListServicesParamsSmbToolType =
  (typeof ListServicesParamsSmbToolType)[keyof typeof ListServicesParamsSmbToolType];

export const listServicesParamsSmbToolType: core.serialization.Schema<
  any,
  ListServicesParamsSmbToolType
> = core.serialization.stringLiteral('list_services');
