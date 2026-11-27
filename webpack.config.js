const fs = require("fs");
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

// app/index.html is directly openable in a browser (it links style.css and
// index.js). For webpack we strip those two tags, then let the bundle inject
// the CSS and JavaScript instead.
const appHtml = fs.readFileSync(
  path.resolve(__dirname, "app/index.html"),
  "utf8"
);

const template = appHtml
  .replace(/\s*<link rel="stylesheet" href="style\.css"\s*\/?>\s*/i, "\n")
  .replace(/\s*<script src="index\.js"><\/script>\s*/i, "\n");

module.exports = {
  entry: "./app/webpack-entry.js",
  module: {
    rules: [
      {
        test: /\.svg$/,
        use: "svg-inline-loader",
      },
      {
        test: /\.css$/i,
        use: ["style-loader", "css-loader"],
      },
      {
        test: /\.(js)$/,
        exclude: /node_modules/,
        use: "babel-loader",
      },
    ],
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    filename: "bundle.js",
  },
  plugins: [new HtmlWebpackPlugin({ templateContent: template })],
  devServer: {
    hot: true,
    open: true,
  },
  mode: "development",
};
