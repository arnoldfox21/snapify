const { igdl } = require('btch-downloader');

async function testInstagram() {
  try {
    const url = 'https://www.instagram.com/reel/DC-uJzTzXvC/'; // Try reel URL format
    console.log('Testing URL:', url);
    const result = await igdl(url);
    console.log('Result Type:', typeof result);
    console.log('Result Keys:', Object.keys(result));
    if (result.result) {
        console.log('Result.result type:', typeof result.result);
        console.log('Result.result[0]:', result.result[0]);
    }
    console.log('Full Result:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

testInstagram();
