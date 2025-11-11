# AI Score 分析模块

## 功能说明

这个模块用于分析品牌或关键词在各大AI平台中的收录情况，包括：
- ChatGPT (OpenAI)
- Claude (Anthropic)
- Gemini (Google)
- Perplexity
- Copilot (Microsoft)

## 分析策略

### 🎯 智能分析方案（推荐）

**只需一个API密钥（GPT）即可分析所有平台！**

系统采用以下策略：
1. **使用GPT分析品牌**：调用OpenAI API，让GPT分析品牌的知名度、在线存在感等信息
2. **智能估算各平台**：基于GPT的分析结果，智能估算该品牌在各个AI平台中的可能收录情况
3. **成本可控**：只需一个GPT API密钥，无需为每个平台单独配置

### 优势
- ✅ **成本低**：只需一个API密钥
- ✅ **准确度高**：基于真实AI分析，而非纯随机数据
- ✅ **实用性强**：无需调用所有平台API，节省成本和时间
- ✅ **可扩展**：未来可以轻松添加更多分析维度

### 备选方案

如果没有配置API密钥，系统会使用基于品牌名称哈希的模拟数据（保证同一品牌结果一致）。

## API 端点

### POST /api/ai-score/analyze

分析品牌在各大AI平台中的收录情况。

**请求体：**
```json
{
  "brandName": "品牌名称或关键词"
}
```

**响应示例：**
```json
{
  "code": 200,
  "msg": "Success",
  "data": {
    "brandName": "Apple",
    "overallScore": 85,
    "platforms": {
      "chatgpt": {
        "platform": "chatgpt",
        "score": 88,
        "status": "indexed",
        "mentions": 1250,
        "lastUpdated": "2024-01-15T10:30:00.000Z",
        "accuracy": "92%",
        "details": {}
      },
      // ... 其他平台
    },
    "metrics": {
      "totalMentions": 5230,
      "indexedPlatforms": "5/5",
      "averageScore": 85,
      "coverageRate": "100%"
    },
    "analyzedAt": "2024-01-15T10:30:00.000Z"
  }
}
```

## 配置API

### 1. 环境变量配置（推荐）

在 `.env` 文件中添加OpenAI API密钥：

```env
# OpenAI API Key (只需这一个！)
OPENAI_API_KEY=sk-...
```

**为什么只需要一个？**
- 系统使用GPT来分析品牌信息
- 基于GPT的分析结果，智能估算各平台的收录情况
- 无需为每个平台单独配置API密钥

### 2. 工作原理

1. **有API密钥时**：
   - 调用GPT分析品牌的知名度、在线存在感等信息
   - 基于分析结果，智能计算各平台的评分
   - 结果更准确，基于真实AI分析

2. **无API密钥时**：
   - 使用基于品牌名称哈希的模拟数据
   - 保证同一品牌结果一致
   - 适合演示和测试

### 3. 扩展检测器（高级）

要添加新的AI平台检测器：

1. 在 `services/platformDetectors/` 目录下创建新的检测器文件
2. 继承 `BaseDetector` 类
3. 实现 `detect()` 和 `calculateScore()` 方法
4. 在 `services/platformDetectors/index.js` 中注册新检测器

示例：
```javascript
const BaseDetector = require('./baseDetector');

class NewPlatformDetector extends BaseDetector {
  constructor(config = {}) {
    super('newplatform', config);
  }

  async detect(brandName) {
    // 实现检测逻辑
  }

  calculateScore(result) {
    // 实现评分计算逻辑
  }
}
```

## 使用示例

### 前端调用

```javascript
const response = await fetch('/api/ai-score/analyze', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ brandName: 'Apple' })
});

const result = await response.json();
console.log(result.data);
```

### 后端直接调用

```javascript
const { analyzeBrand } = require('./modules/aiScore/services');

// 在控制器中使用
const result = await analyzeBrand(req, res, next);
```

## 评分算法

### GPT分析模式

当使用GPT分析时，评分基于：
- **GPT置信度**（0-20分）：GPT对收录可能性的置信度
- **基础可见度**（-10到+10分）：品牌的在线存在感
- **收录可能性**（基础分）：GPT判断是否可能被收录
- **综合计算**：最终分数 = 基础分 + 置信度分 + 可见度分

### 模拟模式

当没有API密钥时，使用基于品牌名称哈希的算法：
- 保证同一品牌每次分析结果一致
- 分数范围：60-100分（随机分布）

### 总分范围
0-100分

## 状态说明

- **indexed** (已收录): 评分 >= 80
- **partial** (部分收录): 评分 >= 60 且 < 80
- **not-indexed** (未收录): 评分 < 60

