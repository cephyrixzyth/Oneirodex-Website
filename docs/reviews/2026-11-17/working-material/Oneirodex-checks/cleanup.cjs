const fs = require('node:fs')
const postcss = require('postcss')
const p='styles.css'
const tree=postcss.parse(fs.readFileSync(p,'utf8'))
const retired=/\.(video-dialog|dialog-close|dialog-video-meta|video-card|video-copy|video-poster|poster-play|poster-duration|poster-shade)(?![\w-])/
tree.walkRules(rule => {
  const keep=rule.selectors.filter(selector=>!retired.test(selector))
  if (!keep.length) rule.remove()
  else if(keep.length!==rule.selectors.length) rule.selectors=keep
})
tree.walkAtRules('media',rule=>{if(!rule.nodes.length)rule.remove()})
fs.writeFileSync(p,tree.toString())
