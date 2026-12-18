import { describe, it, expect } from '@jest/globals';
import {
  whatsAppOpeningMessage,
  whatsAppOpeningMessageRequest,
  whatsAppOpeningMessageResponse,
} from '../../../../src/api/types/WhatsAppOpeningMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppOpeningMessage', () => {
  it('round-trips fully populated', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit wamid', () => {
    const value = {
      templateName: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit deliveredAtUnix', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit readAtUnix', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit repliedAtUnix', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failedAtUnix', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorCode', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      pricingCategory: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pricingCategory', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      billable: true,
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit billable', () => {
    const value = {
      templateName: 'test-value',
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
    } as never;
    const wire = whatsAppOpeningMessageRequest.jsonOrThrow(value);
    const roundTripped = whatsAppOpeningMessageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string templateName', () => {
    const value = {
      templateName: 42,
      wamid: 'test-value',
      sentAtUnix: 1,
      deliveredAtUnix: 1,
      readAtUnix: 1,
      repliedAtUnix: 1,
      failedAtUnix: 1,
      errorCode: 'test-value',
      pricingCategory: 'test-value',
      billable: true,
    } as unknown;
    expect(() => whatsAppOpeningMessageRequest.jsonOrThrow(value)).toThrow();
  });
});
