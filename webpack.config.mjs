import WebExtPlugin from 'web-ext-plugin';

const configs={
    setupWebExtPlugin:{
        sourceDir: 'dist'
    }
}

export default {
  plugins: [new WebExtPlugin(configs.setupWebExtPlugin)],
};