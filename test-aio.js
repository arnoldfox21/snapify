const { aio } = require('btch-downloader');

async function testAIO() {
  try {
    const url = 'https://www.instagram.com/reel/DC-uJzTzXvC/';
    console.log('Testing AIO with URL:', url);
    const result = await aio(url);
    console.log('Result:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('Error:', error);
  }
}

testAIO();
