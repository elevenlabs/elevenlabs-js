import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { veoImageReferenceRole } from '../../api/types/VeoImageReferenceRole';

export const VeoImageReferenceRole: core.serialization.Schema<
  VeoImageReferenceRole.Raw,
  ElevenLabs.VeoImageReferenceRole
> = veoImageReferenceRole;

export declare namespace VeoImageReferenceRole {
  export type Raw = 'subject' | 'style';
}
