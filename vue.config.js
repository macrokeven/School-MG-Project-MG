// vue.config.js
module.exports = {
    configureWebpack: {
        plugins: [
            // 使用 webpack 的内置插件 DefinePlugin
            new (require('webpack')).DefinePlugin({
                __VUE_OPTIONS_API__: JSON.stringify(true),
                __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
                __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false)
            })
        ]
    },
    devServer: {
        proxy: {
            '/api': {
                target: 'http://localhost:8001',
                // target: 'https://smartglass.letoy.tech:13030',
                ws: true,
                changeOrigin: true,
                pathRewrite: {
                    '^/api': '' // 把路径中的 /api 替换成空字符串
                }
            },
            '/letoy-oss-serve': {
                // target: 'http://localhost:8001',
                target: 'https://oss.letoy.tech:3030/api/v4',
                ws: true,
                changeOrigin: true,
                pathRewrite: {
                    '^/letoy-oss-serve': '' // 把路径中的 /letoy-oss-serve 替换成空字符串
                }
            },

        }
    },
}
