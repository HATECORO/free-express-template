const queryProduct = `{
  products (first: 3) {
    edges {
      node {
        id
        title
      }
    }
  }
}`;

module.exports = queryProduct;