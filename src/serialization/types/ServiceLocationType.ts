import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { serviceLocationType } from '../../api/types/ServiceLocationType';

export const ServiceLocationType: core.serialization.Schema<
  ServiceLocationType.Raw,
  ElevenLabs.ServiceLocationType
> = serviceLocationType;

export declare namespace ServiceLocationType {
  export type Raw = 'business' | 'customer';
}
