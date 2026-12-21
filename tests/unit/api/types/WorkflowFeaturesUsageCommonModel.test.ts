import { describe, it, expect } from '@jest/globals';
import {
  workflowFeaturesUsageCommonModel,
  workflowFeaturesUsageCommonModelRequest,
  workflowFeaturesUsageCommonModelResponse,
} from '../../../../src/api/types/WorkflowFeaturesUsageCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowFeaturesUsageCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      enabled: true,
      toolNode: { enabled: true, used: true },
      standaloneAgentNode: { enabled: true, used: true },
      phoneNumberNode: { enabled: true, used: true },
      endNode: { enabled: true, used: true },
      overrideAgentNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enabled', () => {
    const value = {
      toolNode: { enabled: true, used: true },
      standaloneAgentNode: { enabled: true, used: true },
      phoneNumberNode: { enabled: true, used: true },
      endNode: { enabled: true, used: true },
      overrideAgentNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolNode', () => {
    const value = {
      enabled: true,
      standaloneAgentNode: { enabled: true, used: true },
      phoneNumberNode: { enabled: true, used: true },
      endNode: { enabled: true, used: true },
      overrideAgentNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit standaloneAgentNode', () => {
    const value = {
      enabled: true,
      toolNode: { enabled: true, used: true },
      phoneNumberNode: { enabled: true, used: true },
      endNode: { enabled: true, used: true },
      overrideAgentNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit phoneNumberNode', () => {
    const value = {
      enabled: true,
      toolNode: { enabled: true, used: true },
      standaloneAgentNode: { enabled: true, used: true },
      endNode: { enabled: true, used: true },
      overrideAgentNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit endNode', () => {
    const value = {
      enabled: true,
      toolNode: { enabled: true, used: true },
      standaloneAgentNode: { enabled: true, used: true },
      phoneNumberNode: { enabled: true, used: true },
      overrideAgentNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit overrideAgentNode', () => {
    const value = {
      enabled: true,
      toolNode: { enabled: true, used: true },
      standaloneAgentNode: { enabled: true, used: true },
      phoneNumberNode: { enabled: true, used: true },
      endNode: { enabled: true, used: true },
    } as never;
    const wire = workflowFeaturesUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = workflowFeaturesUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
