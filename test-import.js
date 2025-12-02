async function testImport() {
  const imported = await import("btch-downloader");
  console.log("Keys:", Object.keys(imported));
  console.log("aio type:", typeof imported.aio);
  console.log("default.aio type:", typeof imported.default?.aio);
}

testImport();
