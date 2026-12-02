# veerswap-mcp-server

Zero-dependency Model Context Protocol (MCP) stdio server providing multi-chain cryptocurrency address format validation, Memo / Destination Tag requirement checks, and verified non-custodial swap flow references from [VeerSwap](https://veerswap.com/).

## Features

- **Pre-flight address validation** across Bitcoin, Ethereum / EVM (Base, Arbitrum, Polygon), TRON (TRC-20), Solana, XRP, Stellar, and TON.
- **Memo / Destination Tag detection** to prevent missing-tag transfer mistakes.
- **Verified VeerSwap rules**: 70+ chains, 300+ assets, no wallet connection, no sign-up, no token approvals, max 0.25% service fee already included in the quote.

## Quick Start

```json
{
  "mcpServers": {
    "veerswap": {
      "command": "npx",
      "args": ["-y", "veerswap-mcp-server"]
    }
  }
}
```

## Tools

1. `validate_crypto_address(network, address)` — Checks address syntax and whether a Memo / Destination Tag is required.
2. `get_veerswap_swap_rules()` — Returns verified non-custodial swap flow parameters.

## Resources & Official Channels

- **Website**: https://veerswap.com/
- **Exchange BTC to ETH**: https://veerswap.com/exchange/btc-to-eth
- **How to Swap BTC to ETH**: https://veerswap.com/guides/how-to-swap-btc-to-eth
- **USDT TRC20 to ERC20**: https://veerswap.com/exchange/usdt-trc20-to-erc20
- **Supported Networks (70+)**: https://veerswap.com/networks
- **USDT TRC20 vs ERC20 Guide**: https://veerswap.com/guides/usdt-trc20-vs-erc20
- **Firefox Extension**: https://addons.mozilla.org/en-US/firefox/addon/veerswap-address-helper/
- **DEV Community**: https://dev.to/veerswap
- **X (Twitter)**: https://x.com/veerswap
- **Medium**: https://medium.com/@veerswap-official
- **Telegram**: https://t.me/veerswap
