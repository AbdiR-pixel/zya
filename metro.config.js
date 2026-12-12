const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Le serveur (dossier server/ à la racine) a ses propres dépendances : Metro ne doit pas les empaqueter.
// Chemin absolu, pour ne pas bloquer les dossiers `server/` des paquets (expo-router, react-dom…).
const serverDir = path.join(__dirname, 'server').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
config.resolver.blockList = [new RegExp(`^${serverDir}[\\\\/].*`)];

// Chargement paresseux des modules : chacun s'exécute à sa première utilisation, pas au lancement.
// C'est le réglage par défaut des projets React Native ; il raccourcit le démarrage avec Hermes.
const getTransformOptions = config.transformer.getTransformOptions;
config.transformer.getTransformOptions = async (...args) => {
  const options = await getTransformOptions(...args);
  return { ...options, transform: { ...options.transform, inlineRequires: true } };
};

module.exports = config;
