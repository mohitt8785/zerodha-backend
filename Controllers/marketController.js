import axios from "axios";

export const getLiveStock = async (req, res) => {
  try {
    const { symbol } = req.params;

    const url = `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbol}`;

    const response = await axios.get(url, {
      timeout: 5000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64)",
        "Accept": "application/json",
        "Accept-Language": "en-US,en;q=0.9",
        "Referer": "https://finance.yahoo.com/",
      },
    });

    const stock = response.data?.quoteResponse?.result?.[0];

    if (!stock) {
      return res.status(404).json({ message: "Stock not found" });
    }

    res.json({
      symbol: stock.symbol,
      name: stock.longName,
      price: stock.regularMarketPrice,
      change: stock.regularMarketChangePercent,
      high: stock.regularMarketDayHigh,
      low: stock.regularMarketDayLow,
    });

  } catch (error) {
    console.error("Yahoo Error:", error.response?.status || error.message);
    res.status(500).json({ message: "Market API error" });
  }
};
