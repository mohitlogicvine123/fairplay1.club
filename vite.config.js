import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import obfuscatorPlugin from 'vite-plugin-javascript-obfuscator'
import federation from '@originjs/vite-plugin-federation'



// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    obfuscatorPlugin({
      apply: 'build',
      exclude: [
        /node_modules/,     
        /remoteEntry\.js$/,      
        /redux/,                 
        /@reduxjs/,   
        /store/,       
        /slices/,
        /remote-modules/,
        /components\/remote-modules/,
        /src\/pages\/gameDetails\.jsx$/, 
        /routes\/RouteConfig\.js$/,
        /src\/routes\/RouteConfig\.js$/, 
      ],
      options: {
        compact: true,
        controlFlowFlattening: true,
        controlFlowFlatteningThreshold: 1,
        numbersToExpressions: true,
        simplify: true,
        stringArrayShuffle: true,
        splitStrings: true,
        stringArrayThreshold: 1
      },
    }),
    federation({
      name: 'host_app',
      remotes: {
        remote_app: 'https://royalclub9.com/assets/remoteEntry.js?v=1.1'
      },
      shared: {
        react: {
          singleton: true,
          requiredVersion: false,
        },
        'react-dom': {
          singleton: true,
          requiredVersion: false,
        },
        'react-redux': {
          singleton: true,
          requiredVersion: false,
        },
        '@reduxjs/toolkit': {
          singleton: true,
          requiredVersion: false
        },
      }
    }),
  ],
  build: {
    target: 'esnext',
  }
})
