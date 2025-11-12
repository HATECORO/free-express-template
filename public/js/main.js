import Common from './common.js'
import AIScore from './aiScore.js'

class Globle {
  onReady() {
    this.initLazyLoad()
    this.initEvent()
    new Common()
    // 初始化AI评分模块
    this.aiScore = new AIScore()
  }

  initLazyLoad() {

  }

  initEvent() {
    this.initLoginEvent()
  }

  initLoginEvent() {

  }
}
const _RGGLOBLE = new Globle()

_RGGLOBLE.onReady()