import * as core from '../../core';

export const ServiceLocationType = {
  Business: 'business',
  Customer: 'customer',
} as const;

export type ServiceLocationType = (typeof ServiceLocationType)[keyof typeof ServiceLocationType];

export const serviceLocationType: core.serialization.Schema<any, ServiceLocationType> =
  core.serialization.enum_(['business', 'customer']);
