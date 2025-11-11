const subscript = `
  mutation customerCreate($input: CustomerInput!) {
    customerCreate(input: $input) {
      customer {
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
      userErrors {
        field
        message
      }
    }
  }
`;

module.exports = subscript;