import { describe, it, expect } from '@jest/globals';
import {
  getConversationSummaryResponseModel,
  getConversationSummaryResponseModelRequest,
  getConversationSummaryResponseModelResponse,
} from '../../../../src/api/types/GetConversationSummaryResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetConversationSummaryResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      transcriptSummary: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      messagesOmitted: true,
      note: 'test-value',
    } as never;
    const wire = getConversationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callSummaryTitle', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      transcriptSummary: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      messagesOmitted: true,
      note: 'test-value',
    } as never;
    const wire = getConversationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcriptSummary', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      messagesOmitted: true,
      note: 'test-value',
    } as never;
    const wire = getConversationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callSuccessful', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      transcriptSummary: 'test-value',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      messagesOmitted: true,
      note: 'test-value',
    } as never;
    const wire = getConversationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messages', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      transcriptSummary: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messagesOmitted: true,
      note: 'test-value',
    } as never;
    const wire = getConversationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit messagesOmitted', () => {
    const value = {
      conversationId: 'test-value',
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      transcriptSummary: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      note: 'test-value',
    } as never;
    const wire = getConversationSummaryResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getConversationSummaryResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string conversationId', () => {
    const value = {
      conversationId: 42,
      agentId: 'test-value',
      status: 'initiated',
      callSummaryTitle: 'test-value',
      transcriptSummary: 'test-value',
      callSuccessful: 'success',
      messageCount: 1,
      messages: [{ role: 'user', message: 'test-value' }],
      messagesOmitted: true,
      note: 'test-value',
    } as unknown;
    expect(() => getConversationSummaryResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
