import * as core from '../../core';

export const AuditClassName = {
  AccountChange: 'Account Change',
  Authentication: 'Authentication',
  EntityManagement: 'Entity Management',
  UserAccessManagement: 'User Access Management',
  GroupManagement: 'Group Management',
} as const;

export type AuditClassName = (typeof AuditClassName)[keyof typeof AuditClassName];

export const auditClassName: core.serialization.Schema<any, AuditClassName> =
  core.serialization.enum_([
    'Account Change',
    'Authentication',
    'Entity Management',
    'User Access Management',
    'Group Management',
  ]);
