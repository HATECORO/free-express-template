import Common from './common.js'
class Globle {
  onReady() {
    this.initLazyLoad()
    this.initEvent()
    new Common()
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