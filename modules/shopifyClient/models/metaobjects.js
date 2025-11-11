// Metaobjects GraphQL 查询和变更操作

// 创建 Metaobject
const createMetaobject = `
mutation metaobjectCreate($metaobject: MetaobjectCreateInput!) {
  metaobjectCreate(metaobject: $metaobject) {
    metaobject {
      id
      type
      handle
      displayName
      script_content: field(key: "script_content") {
        value
      }
    }
    userErrors {
      field
      message
      code
    }
  }
}`;

// 更新 Metaobject
const updateMetaobject = `
mutation metaobjectUpdate($metaobject: MetaobjectUpdateInput!) {
  metaobjectUpdate(metaobject: $metaobject) {
    metaobject {
      id
      type
      handle
      displayName
      script_content: field(key: "script_content") {
        value
      }
    }
    userErrors {
      field
      message
      code
    }
  }
}`;

// 删除 Metaobject
const deleteMetaobject = `
mutation metaobjectDelete($metaobject: MetaobjectDeleteInput!) {
  metaobjectDelete(metaobject: $metaobject) {
    deletedMetaobjectId
    userErrors {
      field
      message
      code
    }
  }
}`;

// 查询 Metaobject
const getMetaobject = `
query getMetaobject($id: ID!) {
  metaobject(id: $id) {
    id
    type
    handle
    displayName
    updatedAt
    script_content: field(key: "script_content") {
      value
    }
  }
}`;

// 查询 Metaobject 类型
const getMetaobjectType = `
query getMetaobjectType($handle: String!) {
  metaobjectType(handle: $handle) {
    id
    name
    handle
    fieldDefinitions {
      key
      name
      type
      validations {
        name
        value
      }
    }
  }
}`;

// 查询 Metaobjects 列表
const getMetaobjects = `
query getMetaobjects($type: String!, $first: Int = 50, $after: String) {
  metaobjects(type: $type, first: $first, after: $after) {
    edges {
      node {
        id
        type
        handle
        displayName
        updatedAt
        script_content: field(key: "script_content") {
          value
        }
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
}`;

// 查询所有 Metaobject 类型
const getMetaobjectTypes = `
query getMetaobjectTypes($first: Int = 50, $after: String) {
  metaobjectTypes(first: $first, after: $after) {
    edges {
      node {
        id
        name
        handle
        description
        fieldDefinitions {
          key
          name
          type
        }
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
}`;

// 创建 Metaobject 定义
const createMetaobjectDefinition = `
  mutation metaobjectDefinitionCreate($definition: MetaobjectDefinitionCreateInput!) {
    metaobjectDefinitionCreate(definition: $definition) {
      metaobjectDefinition {
        id
        name
        type
        fieldDefinitions {
          key
          name
          type {
            name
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

// 获取 Metaobject 定义
const getMetaobjectDefinition = `
  query metaobjectDefinition($id: ID!) {
    metaobjectDefinition(id: $id) {
      id
      name
      type
      fieldDefinitions {
        key
        name
        type {
          name
        }
      }
    }
  }
`;

// 获取所有 Metaobject 定义
const getMetaobjectDefinitions = `
  query metaobjectDefinitions($first: Int!) {
    metaobjectDefinitions(first: $first) {
      nodes {
        id
        name
        type
        fieldDefinitions {
          key
          name
          type {
            name
          }
        }
      }
    }
  }
`;

// 删除 Metaobject 定义
const deleteMetaobjectDefinition = `
  mutation metaobjectDefinitionDelete($id: ID!) {
    metaobjectDefinitionDelete(id: $id) {
      deletedId
      userErrors {
        field
        message
        code
      }
    }
  }
`;

module.exports = {
  createMetaobject,
  updateMetaobject,
  deleteMetaobject,
  getMetaobject,
  getMetaobjectType,
  getMetaobjects,
  getMetaobjectTypes,
  createMetaobjectDefinition,
  getMetaobjectDefinition,
  getMetaobjectDefinitions,
  deleteMetaobjectDefinition
};
