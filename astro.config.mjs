// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { unified } from '@astrojs/markdown-remark';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  site: "https://felixjhb.com",
  trailingSlash: 'ignore',

  markdown: {
      processor: unified({
          remarkPlugins: [remarkMath],
          rehypePlugins: [rehypeKatex]
      }),
      syntaxHighlight: "prism",
  },

  image: {
      layout: 'constrained'
  },

  fonts: [{
      provider: fontProviders.fontsource(),
      name: "iA Writer Quattro",
      cssVariable: "--font-ia-writer-quattro",
      weights: [400, 700],
      styles: ['normal', 'oblique', 'italic']
  }, {
      provider: fontProviders.fontsource(),
      name: "IBM Plex Sans",
      cssVariable: "--font-ibm-plex-sans",
      weights: [400, 600],
      styles: ['normal', 'italic']
  }, {
      provider: fontProviders.google(),
      name: "Roboto Flex",
      cssVariable: "--font-roboto-flex",
      weights: [800],
      styles: ['normal'],
      variationSettings : "'wdth' 150, 'opsz' 50",
      options : {
          experimental : {
              variableAxis : {
                  wdth: ['150'],
                  opsz : ['50']
              }
          }
      }
  }],

  devToolbar: {
      enabled : false
  },

  integrations: [react()]
});