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
                target: 'http://192.168.3.7:8001',
                // target: 'https://mlife.letoy.tech:8222',
                ws: true,
                changeOrigin: true,
                pathRewrite: {
                    '^/api': '' // 把路径中的 /api 替换成空字符串
                }
            },

        }
    },
}
