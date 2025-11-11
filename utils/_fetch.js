const _fetch = async (params) => {
    const { store, query, variables } = params;
    const storeUrl = store.url;
    const _token = store.token;

    if (!storeUrl || !_token || !query) {
     throw new Error('Store URL, token, and query are required');
    }

    const url = `https://${storeUrl}/admin/api/2025-04/graphql.json`;
    
    // 确保 query 是字符串
    const queryString = typeof query === 'string' ? query : query.toString();
    
    const body = variables ? { query: queryString, variables } : { query: queryString };
    
    const options = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': _token
      },
      body: JSON.stringify(body)
    };

    try {
      const response = await fetch(url, options);
      const result = await response.json();
      
      if (result.errors) {
        console.error('GraphQL errors:', result.errors);
        throw new Error(`Shopify GraphQL request failed: ${JSON.stringify(result.errors)}`);
      }
      
      return result;
    } catch (error) {
      console.error('Fetch error:', error);
      throw new Error(`Shopify GraphQL request failed: ${error.message}`);
    }
}

module.exports = {
    _fetch
}