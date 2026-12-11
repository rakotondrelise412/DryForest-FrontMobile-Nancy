
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Conserver la fonctionnalité expérimentale require.context
config.transformer = {
  ...config.transformer,
  unstable_allowRequireContext: true,
};

// Ajouter le support des fichiers WebAssembly (.wasm)
if (!config.resolver.assetExts.includes('wasm')) {
  config.resolver.assetExts.push('wasm');
}

// Ajouter les en-têtes nécessaires à SharedArrayBuffer pour SQLite Web
const enhanceMiddleware = config.server.enhanceMiddleware;

config.server.enhanceMiddleware = (middleware, metroServer) => {
  const enhancedMiddleware = enhanceMiddleware
    ? enhanceMiddleware(middleware, metroServer)
    : middleware;

  return (req, res, next) => {
    res.setHeader('Cross-Origin-Embedder-Policy', 'credentialless');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');

    return enhancedMiddleware(req, res, next);
  };
};

module.exports = config;
