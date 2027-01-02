// Static dashboard demo configuration; owner checks are not server-side authorization.
window.KNIFEFUNDED_CHECKOUT_CONFIG = Object.freeze({
  OWNER_EMAIL: "knifefundedtest@gmail.com",
  BUNDLE_DISCOUNTS: Object.freeze({ 1: 0, 2: 0.05, 3: 0.10, 4: 0.15 }),
  PROMO_CODES: Object.freeze({ KNIFE30: 0.30, DIWALI35: 0.35 }),
  AFFILIATE_PREFIXES: Object.freeze(["AFF-", "AFFILIATE-"])
});
