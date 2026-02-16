import withNuxt from './.nuxt/eslint.config.mjs';
import checkFile from 'eslint-plugin-check-file';
import prettier from 'eslint-plugin-prettier';

export default withNuxt({
    plugins: {
        'check-file': checkFile,
        prettier,
    },
    rules: {
        'prettier/prettier': 'error',
        'check-file/folder-naming-convention': [
            'error',
            {
                '**/': 'NEXT_JS_APP_ROUTER_CASE',
            },
        ],
        'vue/html-self-closing': [
            'error',
            {
                html: {
                    void: 'always',
                },
            },
        ],
        'vue/max-attributes-per-line': [
            'error',
            {
                singleline: {
                    max: 1,
                },
                multiline: {
                    max: 1,
                },
            },
        ],
        'vue/block-order': [
            'error',
            {
                order: ['script', 'template'],
            },
        ],
        'vue/attributes-order': [
            'error',
            {
                alphabetical: true,
            },
        ],
        quotes: [
            'error',
            'single',
            { allowTemplateLiterals: true, avoidEscape: true },
        ],
    },
});
