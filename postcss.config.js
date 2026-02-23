import postcssGlobalData from '@csstools/postcss-global-data'
import postcssCustomMedia from 'postcss-custom-media'
import postcssImport from 'postcss-import'
import postcssMixins from 'postcss-mixins'
import postcssNesting from 'postcss-nesting'

export default {
  plugins: [
    postcssGlobalData({
      files: ['./src/media.css'],
    }),
    postcssImport(),
    postcssMixins(),
    postcssCustomMedia(),
    postcssNesting(),
  ],
}
