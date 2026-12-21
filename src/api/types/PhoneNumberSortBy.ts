import * as core from '../../core';

export const PhoneNumberSortBy = {
  Label: 'label',
  PhoneNumber: 'phone_number',
} as const;

export type PhoneNumberSortBy = (typeof PhoneNumberSortBy)[keyof typeof PhoneNumberSortBy];

export const phoneNumberSortBy: core.serialization.Schema<any, PhoneNumberSortBy> =
  core.serialization.enum_(['label', 'phone_number']);
