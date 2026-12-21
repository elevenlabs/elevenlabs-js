import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  veoImageReferenceRequest,
  veoImageReferenceResponse,
} from '../../api/types/VeoImageReference';
import type { ImageReference } from './ImageReference';
import type { VeoImageReferenceRole } from './VeoImageReferenceRole';

export const VeoImageReference: core.serialization.Schema<
  VeoImageReference.Raw,
  ElevenLabs.VeoImageReference
> = veoImageReferenceResponse;

export declare namespace VeoImageReference {
  export interface Raw {
    image: ImageReference.Raw;
    role: VeoImageReferenceRole.Raw;
  }
}
