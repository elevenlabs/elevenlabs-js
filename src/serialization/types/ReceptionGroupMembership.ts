import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionGroupMembershipRequest,
  receptionGroupMembershipResponse,
} from '../../api/types/ReceptionGroupMembership';
import type { StrippedStr } from '../../api/types/StrippedStr';

export const ReceptionGroupMembership: core.serialization.Schema<
  ReceptionGroupMembership.Raw,
  ElevenLabs.ReceptionGroupMembership
> = receptionGroupMembershipResponse;

export declare namespace ReceptionGroupMembership {
  export interface Raw {
    label: StrippedStr;
    rank?: number | null;
  }
}
