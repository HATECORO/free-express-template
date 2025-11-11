// Discount Code GraphQL 查询和变更操作

// 根据SKU查询商品变体
const getProductVariantBySku = `
  query getProductVariantBySku($query: String!) {
    productVariants(first: 1, query: $query) {
      edges {
        node {
          id
          title
          sku
          price
          product {
            id
            title
          }
        }
      }
    }
  }
`;

// 创建折扣码（100%折扣，针对特定商品变体）
const createDiscountCode = `
  mutation discountCodeBasicCreate($basicCodeDiscount: DiscountCodeBasicInput!) {
    discountCodeBasicCreate(basicCodeDiscount: $basicCodeDiscount) {
      codeDiscountNode {
        id
        codeDiscount {
          ... on DiscountCodeBasic {
            title
            codes(first: 10) {
              nodes {
                code
              }
            }
            status
            customerSelection {
              ... on DiscountCustomers {
                customers {
                  id
                }
              }
            }
            customerGets {
              value {
                ... on DiscountPercentage {
                  percentage
                }
              }
              items {
                ... on DiscountProducts {
                  productVariants(first: 10) {
                    nodes {
                      id
                      title
                      sku
                    }
                  }
                }
              }
            }
            appliesOncePerCustomer
          }
        }
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

// 创建 BXGY 折扣码（Buy X Get Y）
const createBxgyDiscountCode = `
  mutation discountCodeBxgyCreate($bxgyCodeDiscount: DiscountCodeBxgyInput!) {
    discountCodeBxgyCreate(bxgyCodeDiscount: $bxgyCodeDiscount) {
      codeDiscountNode {
        id
        codeDiscount {
          ... on DiscountCodeBxgy {
            title
            codes(first: 10) {
              nodes {
                code
              }
            }
            status
            customerBuys {
              items {
                ... on DiscountProducts {
                  products(first: 10) {
                    nodes {
                      id
                      title
                    }
                  }
                  productVariants(first: 10) {
                    nodes {
                      id
                      title
                      sku
                    }
                  }
                }
              }
              value {
                ... on DiscountQuantity {
                  quantity
                }
                ... on DiscountPurchaseAmount {
                  amount
                }
              }
            }
            customerGets {
              items {
                ... on DiscountProducts {
                  products(first: 10) {
                    nodes {
                      id
                      title
                    }
                  }
                  productVariants(first: 10) {
                    nodes {
                      id
                      title
                      sku
                    }
                  }
                }
                ... on AllDiscountItems {
                  allItems
                }
              }
              value {
                ... on DiscountOnQuantity {
                  effect {
                    ... on DiscountPercentage {
                      percentage
                    }
                    ... on DiscountAmount {
                      amount {
                        amount
                        currencyCode
                      }
                    }
                  }
                  quantity {
                    quantity
                  }
                }
              }
            }
            appliesOncePerCustomer
            usesPerOrderLimit
          }
        }
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

module.exports = {
  getProductVariantBySku,
  createDiscountCode,
  createBxgyDiscountCode
};

