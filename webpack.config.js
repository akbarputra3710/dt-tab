const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const TerserPlugin = require('terser-webpack-plugin');
const CopyPlugin = require('copy-webpack-plugin');

module.exports = {
  mode: 'production',
  entry: {}, /* static page: no JS entry, HTML handled by HtmlWebpackPlugin */
  output: {
    path: path.resolve(__dirname, 'dist'),
    clean: true
  },
  plugins: [
    /* Autoptimize-equivalent: minify inline HTML/CSS/JS on build */
    new HtmlWebpackPlugin({
      template: './index.html',
      filename: 'index.html',
      inject: false,
      minify: {
        collapseWhitespace: true,
        removeComments: true,
        minifyCSS: true,
        minifyJS: true
      }
    }),
    new CopyPlugin({ patterns: [{ from: 'sw.js', to: 'sw.js' }] })
  ],
  optimization: {
    minimize: true,
    minimizer: [new TerserPlugin({ extractComments: false })]
  },
  performance: { hints: false }
};
