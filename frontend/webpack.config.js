import { fileURLToPath } from 'url';
import { dirname, resolve, join } from 'path';
import { readdirSync } from 'fs';
import TerserPlugin from 'terser-webpack-plugin';
import CssMinimizerPlugin from 'css-minimizer-webpack-plugin';
import MiniCssExtractPlugin from 'mini-css-extract-plugin';

// 🔧 Corrigir __dirname e __filename no modo ESM
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

function getEntries(dir, ext) {
    const entries = {};
    readdirSync(dir)
        .filter(file => file.endsWith(ext))
        .forEach(file => {
            const name = file.replace(ext, "");
            entries[name] = resolve(dir, file);
        });
    return entries;
}

export default (env, argv) => {
    const isDev = argv.mode === 'development';

    const commonSettings = {
        mode: argv.mode,
        devtool: "source-map",
        optimization: {
            minimize: true,
            minimizer: [
                new TerserPlugin({
                    extractComments: false,
                    terserOptions: {
                        format: { comments: false },
                        compress: true,
                        mangle: true
                    }
                }),
                new CssMinimizerPlugin()
            ]
        }
    };

    return [
        // 🔹 JavaScript
        {
            ...commonSettings,
            entry: getEntries(resolve(__dirname, 'src/js'), '.js'),
            output: {
                filename: '[name].min.js',
                path: resolve(__dirname, 'public/js'),
                clean: true
            },
            devServer: isDev
                ? {
                    static: {
                        directory: join(__dirname, 'public'),
                    },
                    watchFiles: ['src/**/*', 'public/**/*'],
                    hot: false,
                    liveReload: true,
                    port: 8080,
                    open: true,
                    client: {
                        overlay: true,
                        progress: true
                    }
                }
                : undefined
        },

        // 🔹 CSS
        {
            ...commonSettings,
            entry: getEntries(resolve(__dirname, 'src/css'), '.css'),
            output: {
                path: resolve(__dirname, 'public/css'),
                clean: true,
                filename: '[name].ignore.js',
            },
            module: {
                rules: [
                    {
                        test: /\.css$/,
                        use: [MiniCssExtractPlugin.loader, 'css-loader']
                    }
                ]
            },
            plugins: [
                new MiniCssExtractPlugin({
                    filename: '[name].min.css'
                }),
                {
                    apply: (compiler) => {
                        compiler.hooks.emit.tap('RemoveExtraJSPlugin', (compilation) => {
                            for (const name of Object.keys(compilation.assets)) {
                                if (name.includes('.ignore.js')) {
                                    delete compilation.assets[name];
                                }
                            }
                        });
                    }
                }
            ],
            devtool: 'source-map',
            optimization: {
                minimize: true,
                runtimeChunk: false,
                splitChunks: false,
            }
        }
    ];
};
