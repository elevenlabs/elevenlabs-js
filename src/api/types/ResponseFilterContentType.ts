import * as core from '../../core';

export const ResponseFilterContentType = {
  ApplicationJson: 'application/json',
} as const;

export type ResponseFilterContentType =
  (typeof ResponseFilterContentType)[keyof typeof ResponseFilterContentType];

export const responseFilterContentType: core.serialization.Schema<any, ResponseFilterContentType> =
  core.serialization.stringLiteral('application/json');
