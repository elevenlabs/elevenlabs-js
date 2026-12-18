import { describe, it, expect } from '@jest/globals';
import {
  customLlm,
  customLlmRequest,
  customLlmResponse,
} from '../../../../src/api/types/CustomLlm';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CustomLlm', () => {
  it('round-trips fully populated', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      url: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit apiKey', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authConnection', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mtlsAuthConnection', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit apiVersion', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiType: 'chat_completions',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit apiType', () => {
    const value = {
      url: 'test-value',
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
    } as never;
    const wire = customLlmRequest.jsonOrThrow(value);
    const roundTripped = customLlmResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = {
      url: 42,
      modelId: 'test-value',
      apiKey: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      mtlsAuthConnection: { authConnectionId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      apiVersion: 'test-value',
      apiType: 'chat_completions',
    } as unknown;
    expect(() => customLlmRequest.jsonOrThrow(value)).toThrow();
  });
});
