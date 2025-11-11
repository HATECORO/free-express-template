const productBundleCreate = `
  mutation productBundleCreate($input: ProductBundleCreateInput!) {
    productBundleCreate(input: $input) {
      productBundleOperation {
        id
        status
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// 注意：ProductBundleComponentInput 支持以下字段：
// - quantity: 数量
// - productId: 产品ID（必需）
// - variantId: 具体变体ID（可选，用于指定特定选项组合）
// - optionSelections: 选项选择数组（可选）
// - quantityOption: 数量选项（可选）

module.exports = productBundleCreate; 