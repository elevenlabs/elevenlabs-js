import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { receptionVertical } from '../../api/types/ReceptionVertical';

export const ReceptionVertical: core.serialization.Schema<
  ReceptionVertical.Raw,
  ElevenLabs.ReceptionVertical
> = receptionVertical;

export declare namespace ReceptionVertical {
  export type Raw =
    | 'salon_barbershop'
    | 'nail_beauty'
    | 'spa'
    | 'medical'
    | 'veterinary'
    | 'fitness'
    | 'home_services'
    | 'photography'
    | 'consulting'
    | 'restaurant'
    | 'dental'
    | 'auto_service'
    | 'tutoring'
    | 'legal'
    | 'real_estate'
    | 'other';
}
