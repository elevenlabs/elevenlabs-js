import { describe, it, expect } from '@jest/globals';
import {
  receptionPhoneAssignment,
  receptionPhoneAssignmentRequest,
  receptionPhoneAssignmentResponse,
} from '../../../../src/api/types/ReceptionPhoneAssignment';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionPhoneAssignment', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
    const value = {
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isByo', () => {
    const value = {
      phoneNumber: 'test-value',
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit provider', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nanpAreaCode', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customerFacingAgentId', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deactivatedAtUnix', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deactivationReason', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit regulatoryStatus', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit regulatoryNumberType', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit regulatoryCountry', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isActive', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      acceptsPublicCalls: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit acceptsPublicCalls', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
    } as never;
    const wire = receptionPhoneAssignmentRequest.jsonOrThrow(value);
    const roundTripped = receptionPhoneAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      phoneNumber: 'test-value',
      isByo: true,
      provider: 'twilio',
      nanpAreaCode: 1,
      customerFacingAgentId: 'test-value',
      deactivatedAtUnix: 1,
      deactivationReason: 'tier_downgrade',
      regulatoryStatus: 'held',
      regulatoryNumberType: 'local',
      regulatoryCountry: 'test-value',
      id: 42,
      createdAtUnix: 1,
      updatedAtUnix: 1,
      isActive: true,
      acceptsPublicCalls: true,
    } as unknown;
    expect(() => receptionPhoneAssignmentRequest.jsonOrThrow(value)).toThrow();
  });
});
