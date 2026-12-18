import { describe, it, expect } from '@jest/globals';
import {
  submitCampaignRecipient,
  submitCampaignRecipientRequest,
  submitCampaignRecipientResponse,
} from '../../../../src/api/types/SubmitCampaignRecipient';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubmitCampaignRecipient', () => {
  it('round-trips fully populated', () => {
    const value = {
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      whatsappUserId: 'test-value',
      id: 'test-value',
      timezoneOverride: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumber', () => {
    const value = {
      phoneNumbers: ['test-value'],
      whatsappUserId: 'test-value',
      id: 'test-value',
      timezoneOverride: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumbers', () => {
    const value = {
      phoneNumber: 'test-value',
      whatsappUserId: 'test-value',
      id: 'test-value',
      timezoneOverride: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappUserId', () => {
    const value = {
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      id: 'test-value',
      timezoneOverride: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit id', () => {
    const value = {
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      whatsappUserId: 'test-value',
      timezoneOverride: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timezoneOverride', () => {
    const value = {
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      whatsappUserId: 'test-value',
      id: 'test-value',
      conversationInitiationClientData: {
        conversationConfigOverride: {},
        customLlmExtraBody: { key: {} },
        userId: 'test-value',
        sourceInfo: { version: 'test-value' },
        branchId: 'test-value',
        environment: 'test-value',
        startingWorkflowNodeId: 'test-value',
        procedureIds: ['test-value'],
        startProcedureIds: ['test-value'],
        dynamicVariables: { key: {} },
      },
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationInitiationClientData', () => {
    const value = {
      phoneNumber: 'test-value',
      phoneNumbers: ['test-value'],
      whatsappUserId: 'test-value',
      id: 'test-value',
      timezoneOverride: 'test-value',
    } as never;
    const wire = submitCampaignRecipientRequest.jsonOrThrow(value);
    const roundTripped = submitCampaignRecipientResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
