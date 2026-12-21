// Hand-written: runs tests/custom. The generated jest.config.mjs only covers tests/unit and tests/wire,
// and the generated tsconfig.json compiles to Node16 modules, which ts-jest cannot run dynamic imports from.
/** @type {import('jest').Config} */
export default {
    testEnvironment: "node",
    roots: ["<rootDir>/tests/custom"],
    moduleNameMapper: { "^(\\.{1,2}/.*)\\.js$": "$1" },
    transform: { "^.+\\.tsx?$": ["ts-jest", { tsconfig: "<rootDir>/tests/tsconfig.json" }] },
};
