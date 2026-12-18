import { describe, it, expect } from '@jest/globals';
import {
  workspaceAuditLogEntryResponseActivityId,
  workspaceAuditLogEntryResponseActivityIdRequest,
  workspaceAuditLogEntryResponseActivityIdResponse,
} from '../../../../src/api/types/WorkspaceAuditLogEntryResponseActivityId';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkspaceAuditLogEntryResponseActivityId', () => {
  it('accepts branch: AccountChangeActivityId', () => {
    const value = 0 as never;
    expect(() =>
      workspaceAuditLogEntryResponseActivityIdResponse.parseOrThrow(
        workspaceAuditLogEntryResponseActivityIdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: AuthenticationActivityId', () => {
    const value = 0 as never;
    expect(() =>
      workspaceAuditLogEntryResponseActivityIdResponse.parseOrThrow(
        workspaceAuditLogEntryResponseActivityIdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: EntityManagementActivityId', () => {
    const value = 0 as never;
    expect(() =>
      workspaceAuditLogEntryResponseActivityIdResponse.parseOrThrow(
        workspaceAuditLogEntryResponseActivityIdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UserAccessManagementActivityId', () => {
    const value = 0 as never;
    expect(() =>
      workspaceAuditLogEntryResponseActivityIdResponse.parseOrThrow(
        workspaceAuditLogEntryResponseActivityIdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: GroupManagementActivityId', () => {
    const value = 0 as never;
    expect(() =>
      workspaceAuditLogEntryResponseActivityIdResponse.parseOrThrow(
        workspaceAuditLogEntryResponseActivityIdRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
