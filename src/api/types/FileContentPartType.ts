import * as core from '../../core';

export const FileContentPartType = {
  File: 'file',
} as const;

export type FileContentPartType = (typeof FileContentPartType)[keyof typeof FileContentPartType];

export const fileContentPartType: core.serialization.Schema<any, FileContentPartType> =
  core.serialization.stringLiteral('file');
