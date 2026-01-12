# LedgerLens — On-chain Data Agent (MCP-backed)

LedgerLens is a neutral, MCP-backed A2A agent that provides on-chain insights: token prices, historical price data, wallet token/NFT holdings, transfers, and transaction history. Under the hood LedgerLens uses an MCP server (e.g., an Alchemy MCP server) for blockchain tooling, but the agent itself is vendor-agnostic and exposes those capabilities via an A2A




## Architecture

- LedgerLens (A2A Agent) — Python agent exposing an AgentCard and Executor via A2A.
- MCP Server — Provides blockchain tools (token prices, nfts, transfers, etc.) and is connected via stdio (Stdio/MCP toolset).
- Optionally a Wallet Agent / Wallet Server for transaction/send/swap features.


### Run A2A Agent

```bash 
uv run -m app --host 0.0.0.0 --port 8080 #default 9999
```
