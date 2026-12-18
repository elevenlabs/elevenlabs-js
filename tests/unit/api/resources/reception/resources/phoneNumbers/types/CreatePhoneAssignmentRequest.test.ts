import { describe, it, expect } from '@jest/globals';
import {
  createPhoneAssignmentRequest,
  createPhoneAssignmentRequestRequest,
  createPhoneAssignmentRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/phoneNumbers/types/CreatePhoneAssignmentRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreatePhoneAssignmentRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      customerFacingAgentId: 'test-value',
      areaCodes: ['test-value'],
      numberType: 'local',
      idempotencyKey: 'test-value',
    } as never;
    const wire = createPhoneAssignmentRequestRequest.jsonOrThrow(value);
    const roundTripped = createPhoneAssignmentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit areaCodes', () => {
    const value = {
      customerFacingAgentId: 'test-value',
      numberType: 'local',
      idempotencyKey: 'test-value',
    } as never;
    const wire = createPhoneAssignmentRequestRequest.jsonOrThrow(value);
    const roundTripped = createPhoneAssignmentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit numberType', () => {
    const value = {
      customerFacingAgentId: 'test-value',
      areaCodes: ['test-value'],
      idempotencyKey: 'test-value',
    } as never;
    const wire = createPhoneAssignmentRequestRequest.jsonOrThrow(value);
    const roundTripped = createPhoneAssignmentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit idempotencyKey', () => {
    const value = {
      customerFacingAgentId: 'test-value',
      areaCodes: ['test-value'],
      numberType: 'local',
    } as never;
    const wire = createPhoneAssignmentRequestRequest.jsonOrThrow(value);
    const roundTripped = createPhoneAssignmentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string customerFacingAgentId', () => {
    const value = {
      customerFacingAgentId: 42,
      areaCodes: ['test-value'],
      numberType: 'local',
      idempotencyKey: 'test-value',
    } as unknown;
    expect(() => createPhoneAssignmentRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
