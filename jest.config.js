// jest.config.js
export default {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.[tj]sx?$': 'babel-jest'
  },
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.cjs'],
  moduleFileExtensions: ['js', 'jsx', 'json']
};