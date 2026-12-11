
const { SMEPay } = require("smepay-node");

const smepay = new SMEPay({
  clientId: process.env.SMEPAY_CLIENT_ID,
  clientSecret: process.env.SMEPAY_CLIENT_SECRET,
  environment: process.env.SMEPAY_ENVIRONMENT || "test",
});

module.exports = smepay;
