const { igdl, aio } = require('btch-downloader');

async function downloadMedia(url) {
  try {
    console.log(`Testing URL: ${url}`);
    
    let result = null;

    if (url.includes("instagram.com")) {
      console.log("Trying igdl...");
      result = await igdl(url);
      console.log("igdl result:", JSON.stringify(result, null, 2));

      // Fallback logic
      if (!result || (Array.isArray(result.result) && result.result.length === 0) || (!result.url && !result.video && !result.media)) {
        console.log("igdl failed or empty, trying aio...");
        result = await aio(url);
        console.log("aio result:", JSON.stringify(result, null, 2));
      }
    }

    if (!result) {
      console.error("No result returned");
      return;
    }

    // Normalize logic check
    const medias = [];
    
    if (result.video) {
        // ... (simplified check)
        console.log("Found result.video");
    }
    if (result.url) {
        console.log("Found result.url");
    }
    if (result.data) {
        console.log("Found result.data");
    }
    if (result.medias) {
        console.log("Found result.medias");
    }

  } catch (error) {
    console.error("Download error:", error);
  }
}

downloadMedia('https://www.instagram.com/reel/DKG8krgseWt/');
