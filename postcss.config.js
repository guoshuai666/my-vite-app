// postcss.config.js
module.exports = {
    plugins: {
        'postcss-pxtorem': {
            'rootValue': 10,
            'unitPrecision': 5,
            'propList': ['*'],
            'selectorBlackList': ['html'],
            'replace': true,
            'mediaQuery': false,
            'minPixelValue': 2,
            exclude: file => {
                return !/_1200\.module/.test(file);
            },
        },
    },
};
