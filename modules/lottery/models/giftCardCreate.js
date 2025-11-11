const giftCardCreate = `
  mutation giftCardCreate($input: GiftCardCreateInput!) {
    giftCardCreate(input: $input) {
      giftCard {
        id
        createdAt
        initialValue {
          amount
          currencyCode
        }
        balance {
          amount
          currencyCode
        }
        customer {
          id
          email
        }
        expiresOn
        enabled
        lastCharacters
      }
      giftCardCode
      userErrors {
        field
        message
      }
    }
  }
`;

module.exports = giftCardCreate;

