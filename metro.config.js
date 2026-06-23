// Learn more: https://docs.expo.dev/guides/customizing-metro/
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const config = getDefaultConfig(__dirname);

// Map the `@/...` import alias to the `src/` directory so Metro resolves it the
// same way TypeScript does (see `paths` in tsconfig.json). Metro doesn't read
// tsconfig paths, so we intercept resolution here.
const srcRoot = path.resolve(__dirname, 'src');
const defaultResolveRequest = config.resolver.resolveRequest;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (moduleName === '@' || moduleName.startsWith('@/')) {
    const relative = moduleName === '@' ? '' : moduleName.slice(2); // strip "@/"
    const target = path.join(srcRoot, relative);
    return context.resolveRequest(context, target, platform);
  }
  return defaultResolveRequest
    ? defaultResolveRequest(context, moduleName, platform)
    : context.resolveRequest(context, moduleName, platform);
};

module.exports = config;
