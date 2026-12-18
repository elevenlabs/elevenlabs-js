import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { ownerGetClientAppointmentsParamsSmbToolType } from '../../api/types/OwnerGetClientAppointmentsParamsSmbToolType';

export const OwnerGetClientAppointmentsParamsSmbToolType: core.serialization.Schema<
  OwnerGetClientAppointmentsParamsSmbToolType.Raw,
  ElevenLabs.OwnerGetClientAppointmentsParamsSmbToolType
> = ownerGetClientAppointmentsParamsSmbToolType;

export declare namespace OwnerGetClientAppointmentsParamsSmbToolType {
  export type Raw = 'owner_get_client_appointments';
}
