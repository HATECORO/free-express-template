import Common from './common.js'
import AIScore from './aiScore.js'
import Contact from './contact.js'
import Auth from './auth.js'

class Globle {
  onReady() {
    this.initLazyLoad()
    this.initEvent()
    new Common()
    // 根据页面路径初始化不同的模块
    if (window.location.pathname === '/contact') {
      this.contact = new Contact()
    } else if (window.location.pathname === '/login' || window.location.pathname === '/register') {
      // 初始化认证模块
      this.auth = new Auth()
    } else if (window.location.pathname.startsWith('/profile')) {
      // 个人中心页面（包括详情页）需要初始化AI评分模块来渲染保存的数据
      this.aiScore = new AIScore()
    } else {
      // 初始化AI评分模块
      this.aiScore = new AIScore()
    }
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