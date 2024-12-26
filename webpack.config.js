module.exports = {
    module: {
      rules: [
        {
          test: /\.(js|jsx)$/,
          exclude: /node_modules\/(?!(openai)\/).*/, // Include 'openai' for transpilation
          use: {
            loader: "babel-loader",
            options: {
              presets: ["@babel/preset-env"]
            }
          }
        }
      ]
    },
    resolve: {
      extensions: [".js", ".jsx"]
    }
  };