import { createRequire } from "node:module";
import type { Config } from "jest";
import type nextJestDefault from "next/jest";

// Node ESM não resolve `next/jest` sem extensão (package exports ausente).
// createRequire garante o caminho CJS `next/jest.js`.
const require = createRequire(import.meta.url);
const nextJest = require("next/jest") as typeof nextJestDefault;

const createJestConfig = nextJest({ dir: "./" });

const config: Config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/"],
  coverageDirectory: "coverage",
  collectCoverageFrom: [
    "src/shared/hooks/**/*.ts",
    "src/infrastructure/**/*.ts",
    "src/app/api/**/strategies/**/*.ts",
    "src/app/api/**/mappers/**/*.ts",
    "src/shared/components/features/**/*.tsx",
    "!src/**/*.d.ts",
    "!src/**/types.ts",
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
};

export default createJestConfig(config);
