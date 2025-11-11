const getGiftCardsByCustomer = `
  query getGiftCardsByCustomer($first: Int, $after: String, $query: String) {
    giftCards(first: $first, after: $after, query: $query) {
      edges {
        node {
          id
          balance {
            amount
            currencyCode
          }
          initialValue {
            amount
            currencyCode
          }
          createdAt
          expiresOn
          enabled
          lastCharacters
          maskedCode
          note
          customer {
            id
            email
            firstName
            lastName
          }
        }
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

module.exports = getGiftCardsByCustomer;

