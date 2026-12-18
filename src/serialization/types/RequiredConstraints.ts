import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  requiredConstraintsRequest,
  requiredConstraintsResponse,
} from '../../api/types/RequiredConstraints';
import type { RequiredConstraint } from './RequiredConstraint';

export const RequiredConstraints: core.serialization.Schema<
  RequiredConstraints.Raw,
  ElevenLabs.RequiredConstraints
> = requiredConstraintsResponse;

export declare namespace RequiredConstraints {
  export interface Raw {
    any_of?: RequiredConstraint.Raw[] | null;
    all_of?: RequiredConstraint.Raw[] | null;
  }
}
