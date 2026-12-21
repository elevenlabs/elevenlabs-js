/** @type {import('jest').Config} */
export default {
  passWithNoTests: true,
  projects: [
    {
      displayName: 'unit',
      preset: 'ts-jest',
      testEnvironment: 'node',
      roots: ['<rootDir>/tests/unit'],
    },
    {
      displayName: 'wire',
      preset: 'ts-jest',
      testEnvironment: 'node',
      roots: ['<rootDir>/tests/wire'],
    },
  ],
};
