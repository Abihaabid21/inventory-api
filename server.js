const express = require('express');
const client = require('prom-client');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const collectDefaultMetrics = client.collectDefaultMetrics;
collectDefaultMetrics({ timeout: 5000 });

function calculateRemainingStock(quantity, sold) {
  if (
    typeof quantity !== 'number' ||
    typeof sold !== 'number' ||
    !Number.isInteger(quantity) ||
    !Number.isInteger(sold) ||
    quantity < 0 ||
    sold < 0
  ) {
    return { error: 'quantity and sold must be non-negative integers' };
  }
  if (sold > quantity) {
    return { error: 'sold cannot exceed quantity' };
  }
  return { remainingStock: quantity - sold };
}

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body;
  const result = calculateRemainingStock(quantity, sold);

  if (result.error) {
    return res.status(400).json({ error: result.error });
  }
  return res.status(200).json({
    quantity,
    sold,
    remainingStock: result.remainingStock,
  });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  res.end(await client.register.metrics());
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Inventory API listening on port ${PORT}`);
  });
}

module.exports = { app, calculateRemainingStock };