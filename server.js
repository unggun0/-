const express = require('express');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
const PORT = 3355;

// 모든 출처 허용 (로컬 전용)
app.use(cors({ origin: '*' }));

// /api/* → BoxHero API로 프록시
app.use('/api', createProxyMiddleware({
  target: 'https://rest.boxhero-app.com',
  changeOrigin: true,
  pathRewrite: { '^/api': '' },
  on: {
    proxyReq: (proxyReq, req) => {
      const auth = req.headers['authorization'];
      if (auth) proxyReq.setHeader('Authorization', auth);
      proxyReq.setHeader('Accept', 'application/json; charset=utf-8');
      proxyReq.setHeader('Accept-Charset', 'utf-8');
    },
    proxyRes: (proxyRes) => {
      proxyRes.headers['content-type'] = 'application/json; charset=utf-8';
    },
    error: (err, req, res) => {
      console.error('Proxy error:', err.message);
      res.status(502).json({ error: 'Proxy error', message: err.message });
    }
  },
  logger: console
}));

app.listen(PORT, () => {
  console.log(`\n✅ BoxHero 프록시 서버 실행 중`);
  console.log(`   주소: http://localhost:${PORT}`);
  console.log(`   종료: Ctrl+C\n`);
});