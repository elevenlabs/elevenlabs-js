import { describe, it, expect } from '@jest/globals';
import {
  conversationConfigOutput,
  conversationConfigOutputRequest,
  conversationConfigOutputResponse,
} from '../../../../src/api/types/ConversationConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit textOnly', () => {
    const value = {
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDurationSeconds', () => {
    const value = {
      textOnly: true,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDurationWarningSeconds', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit clientEvents', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileInput', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit monitoringEnabled', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit monitoringEvents', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dtmfInputSettings', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit backgroundSound', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      sourceAttribution: true,
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceAttribution', () => {
    const value = {
      textOnly: true,
      maxDurationSeconds: 1,
      maxDurationWarningSeconds: 1,
      clientEvents: ['conversation_initiation_metadata'],
      fileInput: { enabled: true, maxFilesInMemory: 1, maxFilesPerConversation: 1 },
      monitoringEnabled: true,
      monitoringEvents: ['conversation_initiation_metadata'],
      dtmfInputSettings: { dtmfInputTimeout: 0.5, hashTerminator: true, redactInput: true },
      backgroundSound: {
        sourceType: 'preset',
        sourceId: 'office2',
        volume: 0.01,
        crossfadeLoop: true,
      },
    } as never;
    const wire = conversationConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
