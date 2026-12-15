// Preview state never changes the published guide's indexability.
module.exports = () => process.env.LP_PREVIEW === '1';
