const getCustomerByEmail = `
  query getCustomerByEmail($query: String!) {
    customers(first: 1, query: $query) {
      edges {
        node {
          id
          firstName
          lastName
          email
          phone
          emailMarketingConsent {
            marketingState
            marketingOptInLevel
          }
          tags
          note
          createdAt
          updatedAt
          state
          verifiedEmail
        }
      }
    }
  }
`;

module.exports = getCustomerByEmail;
