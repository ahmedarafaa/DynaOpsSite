// Production config. The PostHog project key is a public client token, safe to ship.
export const environment = {
  production: true,
  posthogKey: 'phc_yZt9UoJkrBTZSCnfJV7ri4Y82dCfBF5E5sgqMDm5NMqD',
  posthogHost: 'https://us.i.posthog.com',
  gtmId: 'GTM-5R646GDT',
  // Public Web3Forms access key; it only allows sending to the inbox it was issued for.
  web3formsKey: '33b2be66-46a8-4453-a96f-559d74344c65',
};
