// 이 파일을 입고분류기 폴더에 넣고: node test_api.js [토큰]
const token = process.argv[2];
if (!token) { console.log('사용법: node test_api.js YOUR_TOKEN'); process.exit(1); }

async function test(path) {
  const res = await fetch('https://rest.boxhero-app.com' + path, {
    headers: { 'Authorization': `Bearer ${token}`, 'Content-Type': 'application/json' }
  });
  const json = await res.json();
  console.log(`\n=== ${path} ===`);
  console.log(JSON.stringify(json).slice(0, 500));
  return json;
}

(async () => {
  await test('/v1/partners?limit=5');
  await test('/v1/locations?limit=5');
  await test('/v1/items?limit=3');
})();
