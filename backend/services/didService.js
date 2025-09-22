const fetch = require('node-fetch')
const DID_API_KEY = process.env.DID_API_KEY
async function createDidTalk({ imageUrl, script }){
  // Stubbed response. Replace with actual provider integration.
  return { id: 'stub-'+Date.now(), imageUrl, script }
}
module.exports = { createDidTalk }
