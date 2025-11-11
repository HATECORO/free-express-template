const storeConfig = require('../utils/storeConfig');

const beforeRender = async function (req, res, next) {
    req._process = {
        isDevelopment: process.env.NODE_ENV === 'development',
        isMobile: /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(req.headers["user-agent"].toLowerCase())
    }
    
    // 添加店铺配置到请求对象
    req._store = {
        getStoreByName: (storeName) => {
            if (!storeName) return null;
            return storeConfig.stores.find(s => s.storeName.toUpperCase() === storeName.toUpperCase());
        },
        stores: storeConfig.stores
    };
    
    next()
}


module.exports = beforeRender