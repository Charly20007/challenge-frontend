const path = require('path')
const { getDefaultConfig } = require('expo/metro-config')
const { withNativeWind } = require('nativewind/metro')

const config = getDefaultConfig(__dirname)

// Permite importar los mocks compartidos del reto (../mocks)
config.watchFolders = [...(config.watchFolders ?? []), path.resolve(__dirname, '../mocks')]

module.exports = withNativeWind(config, { input: './global.css' })
