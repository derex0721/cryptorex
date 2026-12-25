// 唯一的 Vercel Function：免费版每次部署最多 12 个函数，所以所有接口由这里按路径分发到 server/。
// 用静态 import：Vercel 会把源码转成 CJS，动态 import 拿到的 default 会多包一层。
import aiScreen from '../server/ai-screen.js';
import aiStockTake from '../server/ai-stock-take.js';
import alpha from '../server/alpha.js';
import aster from '../server/aster.js';
import binance from '../server/binance.js';
import bot1Chat from '../server/bot1/chat.js';
import bot1VerifyInvite from '../server/bot1/verify-invite.js';
import bybitClosedPnl from '../server/bybit-closed-pnl.js';
import cexEarn from '../server/cex-earn.js';
import cg from '../server/cg.js';
import coinank from '../server/coinank.js';
import coinglass from '../server/coinglass.js';
import cronRefreshRh from '../server/cron/refresh-rh.js';
import dataroma from '../server/dataroma.js';
import defiLpLeaders from '../server/defi/lp-leaders.js';
import defiLpWallet from '../server/defi/lp-wallet.js';
import defiPools from '../server/defi/pools.js';
import finnhub from '../server/finnhub.js';
import finraShort from '../server/finra-short.js';
import fng from '../server/fng.js';
import futhist from '../server/futhist.js';
import grokX from '../server/grok-x.js';
import gt from '../server/gt.js';
import health from '../server/health.js';
import hl from '../server/hl.js';
import hotDigest from '../server/hot-digest.js';
import hyperbot from '../server/hyperbot.js';
import klines from '../server/klines.js';
import kolPortfolio from '../server/kol-portfolio.js';
import krExchange from '../server/kr-exchange.js';
import ladder from '../server/ladder.js';
import liqmap from '../server/liqmap.js';
import lsratio from '../server/lsratio.js';
import netflow from '../server/netflow.js';
import news from '../server/news.js';
import oi from '../server/oi.js';
import perplist from '../server/perplist.js';
import polygonGex from '../server/polygon-gex.js';
import polymarket from '../server/polymarket.js';
import rhCt from '../server/rh-ct.js';
import rhchain from '../server/rhchain.js';
import solrpc from '../server/solrpc.js';
import sosovalueEtf from '../server/sosovalue-etf.js';
import squareSentiment from '../server/square-sentiment.js';
import stockTrending from '../server/stock-trending.js';
import translate from '../server/translate.js';
import trending from '../server/trending.js';
import usEarningsWeek from '../server/us-earnings-week.js';
import usFundamentals from '../server/us-fundamentals.js';
import usMarketNews from '../server/us-market-news.js';
import volflat from '../server/volflat.js';
import whale from '../server/whale.js';
import yahoo from '../server/yahoo.js';
import sig from '../server/sig/[type].js';
import tool from '../server/tool/[name].js';

const ROUTES = {
  'ai-screen': aiScreen,
  'ai-stock-take': aiStockTake,
  alpha,
  aster,
  binance,
  'bot1/chat': bot1Chat,
  'bot1/verify-invite': bot1VerifyInvite,
  'bybit-closed-pnl': bybitClosedPnl,
  'cex-earn': cexEarn,
  cg,
  coinank,
  coinglass,
  'cron/refresh-rh': cronRefreshRh,
  dataroma,
  'defi/lp-leaders': defiLpLeaders,
  'defi/lp-wallet': defiLpWallet,
  'defi/pools': defiPools,
  finnhub,
  'finra-short': finraShort,
  fng,
  futhist,
  'grok-x': grokX,
  gt,
  health,
  hl,
  'hot-digest': hotDigest,
  hyperbot,
  klines,
  'kol-portfolio': kolPortfolio,
  'kr-exchange': krExchange,
  ladder,
  liqmap,
  lsratio,
  netflow,
  news,
  oi,
  perplist,
  'polygon-gex': polygonGex,
  polymarket,
  'rh-ct': rhCt,
  rhchain,
  solrpc,
  'sosovalue-etf': sosovalueEtf,
  'square-sentiment': squareSentiment,
  'stock-trending': stockTrending,
  translate,
  trending,
  'us-earnings-week': usEarningsWeek,
  'us-fundamentals': usFundamentals,
  'us-market-news': usMarketNews,
  volflat,
  whale,
  yahoo,
};

export default function handler(req, res) {
  const path = req.url.split('?')[0].replace(/^(\/(en|zh))?\/api\/?/, '').replace(/\/$/, '');
  if (Object.hasOwn(ROUTES, path)) return ROUTES[path](req, res);

  const [, group, param] = path.match(/^(sig|tool)\/([^/]+)$/) || [];
  if (group === 'sig') { req.query.type = param; return sig(req, res); }
  if (group === 'tool') { req.query.name = param; return tool(req, res); }

  res.setHeader('Cache-Control', 'no-store');
  return res.status(404).json({ error: 'not_found' });
}
