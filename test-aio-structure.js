const { aio } = require('btch-downloader');

async function testAIO() {
  const url = 'https://www.instagram.com/reel/DKG8krgseWt/';
  try {
    const result = await aio(url);
    console.log('Result type:', typeof result);
    console.log('Data type:', typeof result.data);
    console.log('Is Data Array?', Array.isArray(result.data));
    console.log('Full Result:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('aio error:', error.message);
  }
}

testAIO();
