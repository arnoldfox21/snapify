const { igdl, aio } = require('btch-downloader');

async function testInstagram() {
  const url = 'https://www.instagram.com/reel/DKG8krgseWt/';
  console.log('Testing URL:', url);

  try {
    console.log('--- Testing igdl ---');
    const resultIg = await igdl(url);
    console.log('igdl result:', JSON.stringify(resultIg, null, 2));
  } catch (error) {
    console.error('igdl error:', error.message);
  }

  try {
    console.log('--- Testing aio ---');
    const resultAio = await aio(url);
    console.log('aio result:', JSON.stringify(resultAio, null, 2));
  } catch (error) {
    console.error('aio error:', error.message);
  }
}

testInstagram();
