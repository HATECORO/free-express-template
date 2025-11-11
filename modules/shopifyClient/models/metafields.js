// Metafields GraphQL 查询和变更操作

// 创建 Metafield
const createMetafield = `
  mutation metafieldCreate($input: MetafieldInput!) {
    metafieldCreate(input: $input) {
      metafield {
        id
        namespace
        key
        value
        type
        owner {
          ... on Product {
            id
            title
          }
          ... on Customer {
            id
            firstName
            lastName
          }
          ... on Order {
            id
            name
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// 更新 Metafield
const updateMetafield = `
  mutation metafieldUpdate($input: MetafieldInput!) {
    metafieldUpdate(input: $input) {
      metafield {
        id
        namespace
        key
        value
        type
        updatedAt
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// 删除 Metafield
const deleteMetafield = `
  mutation metafieldDelete($input: MetafieldDeleteInput!) {
    metafieldDelete(input: $input) {
      deletedMetafieldId
      userErrors {
        field
        message
      }
    }
  }
`;

// 查询 Metafield
const getMetafield = `
  query getMetafield($id: ID!) {
    metafield(id: $id) {
      id
      namespace
      key
      value
      type
      createdAt
      updatedAt
      owner {
        ... on Product {
          id
          title
        }
        ... on Customer {
          id
          firstName
          lastName
        }
        ... on Order {
          id
          name
        }
      }
    }
  }
`;

// 查询资源的 Metafields
const getMetafields = `
  query getMetafields($ownerId: ID!, $first: Int = 50, $after: String) {
    metafields(ownerId: $ownerId, first: $first, after: $after) {
      edges {
        node {
          id
          namespace
          key
          value
          type
          createdAt
          updatedAt
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

module.exports = {
  createMetafield,
  updateMetafield,
  deleteMetafield,
  getMetafield,
  getMetafields
};
