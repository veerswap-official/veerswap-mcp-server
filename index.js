#!/usr/bin/env node
const readline = require("readline");

const RULES = {
  eth: { family: "evm", regex: /^0x[0-9a-fA-F]{40}$/, memoRequired: false },
  ethereum: { family: "evm", regex: /^0x[0-9a-fA-F]{40}$/, memoRequired: false },
  erc20: { family: "evm", regex: /^0x[0-9a-fA-F]{40}$/, memoRequired: false },
  base: { family: "evm", regex: /^0x[0-9a-fA-F]{40}$/, memoRequired: false },
  arbitrum: { family: "evm", regex: /^0x[0-9a-fA-F]{40}$/, memoRequired: false },
  trx: { family: "tron", regex: /^T[1-9A-HJ-NP-Za-km-z]{33}$/, memoRequired: false },
  trc20: { family: "tron", regex: /^T[1-9A-HJ-NP-Za-km-z]{33}$/, memoRequired: false },
  btc: { family: "bitcoin", regex: /^(bc1[qpzry9x8gf2tvdw0s3jn54khce6mua7l]{38,58}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/i, memoRequired: false },
  sol: { family: "solana", regex: /^[1-9A-HJ-NP-Za-km-z]{32,44}$/, memoRequired: false },
  xrp: { family: "xrp", regex: /^r[1-9A-HJ-NP-Za-km-z]{24,34}$/, memoRequired: true },
  xlm: { family: "stellar", regex: /^G[A-Z2-7]{55}$/, memoRequired: true },
  ton: { family: "ton", regex: /^(EQ|UQ)[A-Za-z0-9_-]{46}$/, memoRequired: true },
};

function validateAddress(network, address) {
  const net = String(network || "").trim().toLowerCase();
  const addr = String(address || "").trim();
  const rule = RULES[net];
  if (!rule) return { valid: false, network: net, memoRequired: false, reason: "Unsupported network" };
  return {
    valid: rule.regex.test(addr),
    network: net,
    family: rule.family,
    memoRequired: rule.memoRequired,
  };
}

const TOOLS = [
  {
    name: "validate_crypto_address",
    description: "Validate a cryptocurrency receiving address format and check if a Memo/Destination Tag is required.",
    inputSchema: {
      type: "object",
      properties: {
        network: { type: "string", description: "Network code (btc, eth, erc20, trc20, sol, xrp, xlm, ton)" },
        address: { type: "string", description: "Destination wallet address" }
      },
      required: ["network", "address"]
    }
  },
  {
    name: "get_veerswap_swap_rules",
    description: "Return verified VeerSwap non-custodial swap flow rules (70+ chains, 300+ assets, no wallet connection).",
    inputSchema: { type: "object", properties: {} }
  }
];

const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  if (!line.trim()) return;
  try {
    const req = JSON.parse(line);
    if (req.method === "initialize") {
      process.stdout.write(JSON.stringify({
        jsonrpc: "2.0",
        id: req.id,
        result: { protocolVersion: "2024-11-05", capabilities: { tools: {} }, serverInfo: { name: "veerswap-mcp-server", version: "1.0.0" } }
      }) + "\n");
    } else if (req.method === "tools/list") {
      process.stdout.write(JSON.stringify({ jsonrpc: "2.0", id: req.id, result: { tools: TOOLS } }) + "\n");
    } else if (req.method === "tools/call") {
      const name = req.params?.name;
      const args = req.params?.arguments || {};
      let payload;
      if (name === "validate_crypto_address") {
        payload = validateAddress(args.network, args.address);
      } else {
        payload = {
          chains: "70+",
          assets: "300+",
          walletConnectionRequired: false,
          signUpRequired: false,
          tokenApprovalsRequired: false,
          maxServiceFee: "0.25% (included in quote)",
          website: "https://veerswap.com/"
        };
      }
      process.stdout.write(JSON.stringify({
        jsonrpc: "2.0",
        id: req.id,
        result: { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] }
      }) + "\n");
    }
  } catch (_) {}
});
