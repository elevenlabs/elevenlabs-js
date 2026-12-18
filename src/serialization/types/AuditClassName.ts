import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { auditClassName } from '../../api/types/AuditClassName';

export const AuditClassName: core.serialization.Schema<
  AuditClassName.Raw,
  ElevenLabs.AuditClassName
> = auditClassName;

export declare namespace AuditClassName {
  export type Raw =
    | 'Account Change'
    | 'Authentication'
    | 'Entity Management'
    | 'User Access Management'
    | 'Group Management';
}
