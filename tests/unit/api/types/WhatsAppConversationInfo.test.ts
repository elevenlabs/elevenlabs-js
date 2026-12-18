import { describe, it, expect } from '@jest/globals';
import {
  whatsAppConversationInfo,
  whatsAppConversationInfoRequest,
  whatsAppConversationInfoResponse,
} from '../../../../src/api/types/WhatsAppConversationInfo';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WhatsAppConversationInfo', () => {
  it('round-trips fully populated', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit direction', () => {
    const value = {
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit whatsappPhoneNumberId', () => {
    const value = {
      direction: 'inbound',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit awaitingFirstUserMessage', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit recipient', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callPermissionRequest', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit callResult', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      openingMessage: {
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
      },
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit openingMessage', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 'test-value',
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
    } as never;
    const wire = whatsAppConversationInfoRequest.jsonOrThrow(value);
    const roundTripped = whatsAppConversationInfoResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string whatsappUserId', () => {
    const value = {
      direction: 'inbound',
      whatsappPhoneNumberId: 'test-value',
      whatsappUserId: 42,
      awaitingFirstUserMessage: true,
      recipient: { phone: 'test-value', bsuid: 'test-value' },
      callPermissionRequest: {
        state: 'blocked',
        requestedAtUnix: 1,
        respondedAtUnix: 1,
        permanent: true,
        grantedByUserCall: true,
      },
      callResult: 'answered',
      openingMessage: {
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
      },
    } as unknown;
    expect(() => whatsAppConversationInfoRequest.jsonOrThrow(value)).toThrow();
  });
});
