import { describe, it, expect } from '@jest/globals';
import {
  featuresUsageCommonModel,
  featuresUsageCommonModelRequest,
  featuresUsageCommonModelResponse,
} from '../../../../src/api/types/FeaturesUsageCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('FeaturesUsageCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languageDetection', () => {
    const value = {
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferToAgent', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transferToNumber', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit multivoice', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dtmfTones', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit externalMcpServers', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit piiZrmWorkspace', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit piiZrmAgent', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolDynamicVariableUpdates', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isLivekit', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voicemailDetection', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dtmfInput', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflow', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agentTesting', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit versioning', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileInput', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit freeformProcedure', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      structuredProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit structuredProcedure', () => {
    const value = {
      languageDetection: { enabled: true, used: true },
      transferToAgent: { enabled: true, used: true },
      transferToNumber: { enabled: true, used: true },
      multivoice: { enabled: true, used: true },
      dtmfTones: { enabled: true, used: true },
      externalMcpServers: { enabled: true, used: true },
      piiZrmWorkspace: true,
      piiZrmAgent: true,
      toolDynamicVariableUpdates: { enabled: true, used: true },
      isLivekit: true,
      voicemailDetection: { enabled: true, used: true },
      dtmfInput: { enabled: true, used: true },
      workflow: {
        enabled: true,
        toolNode: { enabled: true, used: true },
        standaloneAgentNode: { enabled: true, used: true },
        phoneNumberNode: { enabled: true, used: true },
        endNode: { enabled: true, used: true },
        overrideAgentNode: { enabled: true, used: true },
      },
      agentTesting: {
        enabled: true,
        testsRanAfterLastModification: true,
        testsRanInLast7Days: true,
      },
      versioning: { enabled: true, used: true },
      fileInput: { enabled: true, used: true },
      freeformProcedure: { enabled: true, used: true },
    } as never;
    const wire = featuresUsageCommonModelRequest.jsonOrThrow(value);
    const roundTripped = featuresUsageCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
