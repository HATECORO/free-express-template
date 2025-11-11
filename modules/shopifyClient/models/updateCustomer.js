const updateCustomer = `
  mutation customerEmailMarketingConsentUpdate($input: CustomerEmailMarketingConsentUpdateInput!) {
    customerEmailMarketingConsentUpdate(input: $input) {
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

module.exports = updateCustomer;
