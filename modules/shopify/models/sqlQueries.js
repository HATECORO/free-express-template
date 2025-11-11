/**
 * Shopify模块相关的SQL查询语句
 */

// PostgreSQL查询语句 - Shopify相关
const postgres = {
  shopify: {
    getOrderTrackByTrackingNo: 'SELECT * FROM order_tracks WHERE "trackingNo" = $1 AND "store" = $2',
    getOrderTrackByTrackingId: 'SELECT * FROM order_tracks WHERE "orderNo" = $1 AND "store" = $2',
    getAllOrderTracks: 'SELECT * FROM order_tracks ORDER BY created_at DESC',
    updateOrderTrack: 'UPDATE order_tracks SET status = $1 WHERE id = $2'
  }
};

// GraphQL查询语句 - Shopify相关
const graphql = {
  shopify: {
    // 严格按订单名称和邮箱同时搜索（较简化的字段）
    getOrderDetailsByNameAndEmailStrict: `
      query {
        orders(first: 1, query: "name:{{orderName}} email:{{email}}") {
          edges {
            node {
              id
              name
              email
              phone
              createdAt
              displayFinancialStatus
              displayFulfillmentStatus
              totalPriceSet {
                shopMoney {
                  amount
                  currencyCode
                }
              }
              shippingAddress {
                address1
                address2
                city
                company
                province
                country
                zip
                name
                phone
              }
              lineItems(first: 10) {
                edges {
                  node {
                    name
                    quantity
                    originalUnitPriceSet {
                      shopMoney {
                        amount
                        currencyCode
                      }
                    }
                    discountedUnitPriceSet {
                      shopMoney {
                        amount
                        currencyCode
                      }
                    }
                    variant {
                      sku
                      title
                      image {
                        url
                      }
                    }
                    product {
                      hasOnlyDefaultVariant
                    }
                  }
                }
              }
              fulfillments {
                trackingInfo {
                  number
                  url
                }
              }
            }
          }
        }
      }
    `,
    getOrderDetailsByNameAndEmail: `
      query {
        orders(first: 1, query: "name:{{orderName}}") {
          edges {
            node {
              id
              name
              email
              phone
              createdAt
              processedAt
              displayFinancialStatus
              displayFulfillmentStatus
              totalPriceSet {
                shopMoney {
                  amount
                  currencyCode
                }
              }
              customer {
                firstName
                lastName
                email
                phone
              }
              shippingAddress {
                address1
                address2
                city
                company
                province
                country
                zip
                name
                phone
              }
              lineItems(first: 10) {
                edges {
                  node {
                    id
                    name
                    quantity
                    originalUnitPriceSet {
                      shopMoney {
                        amount
                        currencyCode
                      }
                    }
                    discountedUnitPriceSet {
                      shopMoney {
                        amount
                        currencyCode
                      }
                    }
                    variant {
                      sku
                      title
                      image {
                        url
                      }
                    }
                    product {
                      hasOnlyDefaultVariant
                      featuredImage {
                        url
                        altText
                        width
                        height
                        id
                      }
                    }
                  }
                }
              }
              fulfillments {
                id
                createdAt
                updatedAt
                status
                deliveredAt
                estimatedDeliveryAt
                trackingInfo {
                  number
                  url
                  company
                }
                fulfillmentLineItems(first: 10) {
                  edges {
                    node {
                      lineItem {
                        id
                        name
                        variant {
                          sku
                          title
                        }
                      }
                      quantity
                    }
                  }
                }
              }
              shippingLine {
                code
                title
                source
              }
            }
          }
        }
      }
    `,
    getOrderDetailsById: `
      query {
        order(id: "{{orderId}}") {
          id
          name
          email
          phone
          createdAt
          processedAt
          displayFinancialStatus
          displayFulfillmentStatus
          totalPriceSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          subtotalPriceSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          totalTaxSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          totalShippingPriceSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          totalDiscountsSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          totalRefundedSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          netPaymentSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          currentTotalPriceSet {
            shopMoney {
              amount
              currencyCode
            }
          }
          customer {
            firstName
            lastName
            email
            phone
          }
          shippingAddress {
            address1
            address2
            city
            company
            province
            country
            zip
            name
            phone
          }
          billingAddress {
            address1
            address2
            city
            company
            province
            country
            zip
            name
            phone
          }
          lineItems(first: 10) {
            edges {
              node {
                id
                name
                quantity
                originalUnitPriceSet {
                  shopMoney {
                    amount
                    currencyCode
                  }
                }
                discountedUnitPriceSet {
                  shopMoney {
                    amount
                    currencyCode
                  }
                }
                variant {
                  sku
                  title
                  image {
                    url
                  }
                }
                product {
                  hasOnlyDefaultVariant
                  featuredImage {
                    url
                    altText
                    width
                    height
                    id
                  }
                }
              }
            }
          }
          fulfillments {
            id
            createdAt
            updatedAt
            status
            deliveredAt
            estimatedDeliveryAt
            trackingInfo {
              number
              url
              company
            }
            fulfillmentLineItems(first: 10) {
              edges {
                node {
                  lineItem {
                    id
                    name
                    variant {
                      sku
                      title
                    }
                  }
                  quantity
                }
              }
            }
          }
          shippingLine {
            code
            title
            source
          }
          refunds {
            id
            createdAt
            note
            totalRefundedSet {
              shopMoney {
                amount
                currencyCode
              }
            }
            refundLineItems(first: 50) {
              edges {
                node {
                  id
                  quantity
                  restocked
                  subtotalSet {
                    shopMoney {
                      amount
                      currencyCode
                    }
                  }
                  totalTaxSet {
                    shopMoney {
                      amount
                      currencyCode
                    }
                  }
                  lineItem {
                    id
                    name
                    quantity
                    variant {
                      id
                      title
                      sku
                    }
                  }
                }
              }
            }
            refundShippingLines(first: 10) {
              edges {
                node {
                  id
                  shippingLine {
                    id
                    title
                  }
                }
              }
            }
            transactions(first: 10) {
              edges {
                node {
                  id
                  kind
                  status
                  createdAt
                  amountSet {
                    shopMoney {
                      amount
                      currencyCode
                    }
                  }
                }
              }
            }
          }
        }
        shop {
          id
          name
          email
          myshopifyDomain
          description
          timezoneAbbreviation
          timezoneOffset
          primaryDomain {
            host
            sslEnabled
          }
          billingAddress {
            address1
            address2
            city
            company
            province
            country
            zip
            phone
          }
          currencyCode
          weightUnit
          plan {
            displayName
            partnerDevelopment
            shopifyPlus
          }
        }
      }
    `,
    
    // 根据产品ID查询产品详情
    getProductById: `
      query {
        product(id: "{{productId}}") {
          id
          handle
          title
          description
          descriptionHtml
          vendor
          productType
          tags
          status
          createdAt
          updatedAt
          publishedAt
          totalInventory
          tracksInventory
          hasOnlyDefaultVariant
          isGiftCard
          legacyResourceId
          onlineStoreUrl
          options(first: 50) {
            id
            name
            values
            position
          }
          bundleComponents(first: 50) {
            nodes {
              componentProduct {
                id
                handle
                title
                description
                descriptionHtml
                vendor
                productType
                tags
                status
                createdAt
                updatedAt
                publishedAt
                totalInventory
                tracksInventory
                hasOnlyDefaultVariant
                isGiftCard
                legacyResourceId
                onlineStoreUrl
                availablePublicationsCount {
                  count
                }
                options(first: 50) {
                  id
                  name
                  values
                  position
                }
                featuredImage {
                  id
                  url
                  altText
                  width
                  height
                }
                images(first: 10) {
                  edges {
                    node {
                      id
                      url
                      altText
                      width
                      height
                    }
                  }
                }
                seo {
                  title
                  description
                }
                priceRangeV2 {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                  maxVariantPrice {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
          variants(first: 50) {
            edges {
              node {
                id
                title
                sku
                barcode
                price
                compareAtPrice
                inventoryQuantity
                availableForSale
                taxable
                position
                createdAt
                updatedAt
                inventoryPolicy
                selectedOptions {
                  name
                  value
                }
                image {
                  id
                  url
                  altText
                  width
                  height
                }
              }
            }
          }
          images(first: 10) {
            edges {
              node {
                id
                url
                altText
                width
                height
              }
            }
          }
          featuredImage {
            id
            url
            altText
            width
            height
          }
          seo {
            title
            description
          }
          priceRangeV2 {
            minVariantPrice {
              amount
              currencyCode
            }
            maxVariantPrice {
              amount
              currencyCode
            }
          }
        }
        shop {
          id
          name
          email
          myshopifyDomain
          currencyCode
          primaryDomain {
            host
            sslEnabled
          }
        }
      }
    `,
    
    // 根据SKU查询产品详情（通过变体SKU搜索）
    getProductBySku: `
      query {
        productVariants(first: 1, query: "sku:{{sku}}") {
          edges {
            node {
              id
              title
              sku
              barcode
              price
              compareAtPrice
              inventoryQuantity
              availableForSale
              taxable
              position
              createdAt
              updatedAt
              inventoryPolicy
              selectedOptions {
                name
                value
              }
              image {
                id
                url
                altText
                width
                height
              }
              product {
                id
                handle
                title
                description
                descriptionHtml
                vendor
                productType
                tags
                status
                createdAt
                updatedAt
                publishedAt
                totalInventory
                tracksInventory
                hasOnlyDefaultVariant
                isGiftCard
                legacyResourceId
                onlineStoreUrl
                options(first: 50) {
                  id
                  name
                  values
                  position
                }
                bundleComponents(first: 50) {
                  nodes {
                    componentProduct {
                      id
                      handle
                      title
                      description
                      descriptionHtml
                      vendor
                      productType
                      tags
                      status
                      createdAt
                      updatedAt
                      publishedAt
                      totalInventory
                      tracksInventory
                      hasOnlyDefaultVariant
                      isGiftCard
                      legacyResourceId
                      onlineStoreUrl
                      availablePublicationsCount {
                        count
                      }
                      options(first: 50) {
                        id
                        name
                        values
                        position
                      }
                      featuredImage {
                        id
                        url
                        altText
                        width
                        height
                      }
                      images(first: 10) {
                        edges {
                          node {
                            id
                            url
                            altText
                            width
                            height
                          }
                        }
                      }
                      seo {
                        title
                        description
                      }
                      priceRangeV2 {
                        minVariantPrice {
                          amount
                          currencyCode
                        }
                        maxVariantPrice {
                          amount
                          currencyCode
                        }
                      }
                    }
                  }
                }
                variants(first: 50) {
                  edges {
                    node {
                      id
                      title
                      sku
                      barcode
                      price
                      compareAtPrice
                      inventoryQuantity
                      availableForSale
                      taxable
                      position
                      createdAt
                      updatedAt
                      inventoryPolicy
                      selectedOptions {
                        name
                        value
                      }
                      image {
                        id
                        url
                        altText
                        width
                        height
                      }
                    }
                  }
                }
                images(first: 10) {
                  edges {
                    node {
                      id
                      url
                      altText
                      width
                      height
                    }
                  }
                }
                featuredImage {
                  id
                  url
                  altText
                  width
                  height
                }
                seo {
                  title
                  description
                }
                priceRangeV2 {
                  minVariantPrice {
                    amount
                    currencyCode
                  }
                  maxVariantPrice {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
        shop {
          id
          name
          email
          myshopifyDomain
          currencyCode
          primaryDomain {
            host
            sslEnabled
          }
        }
      }
    `,
    
    // 设置元字段（创建或更新）
    metafieldsSet: `
      mutation metafieldsSet($metafields: [MetafieldsSetInput!]!) {
        metafieldsSet(metafields: $metafields) {
          metafields {
            id
            namespace
            key
            value
            type
            description
            createdAt
            updatedAt
          }
          userErrors {
            field
            message
            code
          }
        }
      }
    `,
    
    // 删除元字段
    metafieldsDelete: `
      mutation metafieldsDelete($metafields: [MetafieldsDeleteInput!]!) {
        metafieldsDelete(metafields: $metafields) {
          deletedMetafields {
            ownerId
            namespace
            key
          }
          userErrors {
            field
            message
            code
          }
        }
      }
    `,
    
    // 查询Shop元字段
    getShopMetafields: `
      query($namespace: String, $first: Int) {
        shop {
          id
          name
          metafields(namespace: $namespace, first: $first) {
            edges {
              node {
                id
                namespace
                key
                value
                type
                description
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    `,
    
    // 查询Product元字段
    getProductMetafields: `
      query($productId: ID!, $namespace: String, $first: Int) {
        product(id: $productId) {
          id
          title
          metafields(namespace: $namespace, first: $first) {
            edges {
              node {
                id
                namespace
                key
                value
                type
                description
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    `,
    
    // 查询Collection元字段
    getCollectionMetafields: `
      query($collectionId: ID!, $namespace: String, $first: Int) {
        collection(id: $collectionId) {
          id
          title
          metafields(namespace: $namespace, first: $first) {
            edges {
              node {
                id
                namespace
                key
                value
                type
                description
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    `,
    
    // 查询Customer元字段
    getCustomerMetafields: `
      query($customerId: ID!, $namespace: String, $first: Int) {
        customer(id: $customerId) {
          id
          displayName
          metafields(namespace: $namespace, first: $first) {
            edges {
              node {
                id
                namespace
                key
                value
                type
                description
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    `,
    
    // 通过keys查询Shop元字段
    getShopMetafieldsByKeys: `
      query($keys: [String!]!, $first: Int) {
        shop {
          id
          name
          metafields(keys: $keys, first: $first) {
            edges {
              node {
                id
                namespace
                key
                value
                type
                description
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    `,
    
    // 通过keys查询Product元字段
    getProductMetafieldsByKeys: `
      query($productId: ID!, $keys: [String!]!, $first: Int) {
        product(id: $productId) {
          id
          title
          metafields(keys: $keys, first: $first) {
            edges {
              node {
                id
                namespace
                key
                value
                type
                description
                createdAt
                updatedAt
              }
            }
          }
        }
      }
    `
  }
};

module.exports = {
  postgres,
  graphql
};
