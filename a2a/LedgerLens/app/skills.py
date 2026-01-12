"""Define A2A Agent skills for Alchemy MCP Server tools."""

from a2a.types import AgentSkill


def get_token_price_skills() -> list[AgentSkill]:
    """Token price query skills."""
    return [
        AgentSkill(
            id='fetch_token_price_by_symbol',
            name='Fetch Token Price by Symbol',
            description='Get current price data for tokens by their symbol.  Query one or multiple tokens at once (e.g., ETH, BTC, USDC).',
            tags=['blockchain', 'token', 'price', 'crypto', 'current'],
            examples=[
                'What is the current price of ETH? ',
                'Show me Bitcoin and Ethereum prices',
                'Get the price of BTC, ETH, and USDC',
                'What are token prices for SOL and ADA?',
                'Tell me the current price of Dogecoin'
            ],
        ),
        AgentSkill(
            id='fetch_token_price_by_address',
            name='Fetch Token Price by Contract Address',
            description='Get current price data for tokens using their contract address and blockchain network (e.g., eth-mainnet, base-mainnet, arbitrum-mainnet).',
            tags=['blockchain', 'token', 'price', 'contract', 'address'],
            examples=[
                'What is the price of token at 0x1234567890123456789012345678901234567890 on Ethereum mainnet?',
                'Show me the price of this Base token:  0xabcdefabcdefabcdefabcdefabcdefabcdefabcd',
                'Get the price of token address 0x...  on Arbitrum',
                'What is the current value of this contract address on multiple networks?'
            ],
        ),
        AgentSkill(
            id='fetch_token_price_history_by_symbol',
            name='Fetch Token Price History by Symbol',
            description='Retrieve historical price data for tokens with specific date ranges and time intervals. Specify start time, end time, and interval (e.g., 1h, 1d).',
            tags=['blockchain', 'token', 'price', 'history', 'chart', 'analysis'],
            examples=[
                'Show me Bitcoin price history from January 1 to February 1, 2023 with daily intervals',
                'Get Ethereum price data for the last 30 days with hourly intervals',
                'What was the price of ETH from March 2024 to present with daily data?',
                'Retrieve USDC price history for the past month with 6-hour intervals',
                'Show me monthly Bitcoin prices for the entire year 2023'
            ],
        ),
        AgentSkill(
            id='fetch_token_price_history_by_timeframe',
            name='Fetch Token Price History by Time Frame',
            description='Retrieve historical price data using flexible time frames or natural language expressions (e.g., "last week", "past 30 days", "yesterday") with custom intervals.',
            tags=['blockchain', 'token', 'price', 'history', 'timeframe', 'natural-language'],
            examples=[
                'Show me ETH price for the last week',
                'Get BTC price for the past 30 days',
                'What was Bitcoin price yesterday?',
                'Show me token prices for the last month with daily intervals',
                'Get Ethereum price history for the past year',
                'What were ETH prices in the last 7 days?'
            ],
        ),
    ]


def get_multichain_token_skills() -> list[AgentSkill]:
    """Multichain token balance and ownership skills."""
    return [
        AgentSkill(
            id='fetch_tokens_owned_by_multichain_addresses',
            name='Fetch Tokens Owned by Multichain Addresses',
            description='Get token balances (including USD values) for multiple wallet addresses across multiple blockchain networks in a single query.',
            tags=['blockchain', 'tokens', 'balance', 'multichain', 'wallet', 'portfolio'],
            examples=[
                'What tokens does 0xabcdefabcdefabcdefabcdefabcdefabcdefabcd hold on Ethereum and Base?',
                'Show me token balances for wallet 0x1234567890123456789012345678901234567890 across all chains',
                'Which tokens does 0xdefdefdefdefdefdefdefdefdefdefdefdefdefd own on Ethereum, Base, and Arbitrum?',
                'Get the token portfolio for these addresses:  0xaaa...  and 0xbbb...  on Ethereum',
                'Show me what tokens this wallet owns with their current values'
            ],
        ),
    ]


def get_transaction_skills() -> list[AgentSkill]:
    """Transaction and transfer history skills."""
    return [
        AgentSkill(
            id='fetch_address_transaction_history',
            name='Fetch Address Transaction History',
            description='Get comprehensive transaction history for wallet addresses across multiple blockchain networks with pagination support.',
            tags=['blockchain', 'transactions', 'history', 'wallet', 'activity'],
            examples=[
                'Show recent transactions for wallet 0xdefdefdefdefdefdefdefdefdefdefdefdefdefd on Ethereum',
                'Get the last 10 transactions for address 0x999999999999999999999999999999999999999',
                'What is the transaction history for this wallet on Base network?',
                'Show me all transactions for 0xabc... in the past month',
                'Get transaction details for wallet 0x...  across multiple networks'
            ],
        ),
        AgentSkill(
            id='fetch_transfers',
            name='Fetch Asset Transfers',
            description='Query detailed asset transfer data with advanced filtering options.  Filter by block range, sender/receiver addresses, contract addresses, and transfer types (ERC-20, ERC-721, ERC-1155, etc.).',
            tags=['blockchain', 'transfers', 'assets', 'filtering', 'erc20', 'erc721', 'nft'],
            examples=[
                'Show me all ERC-20 transfers to or from 0xghighighighighighighighighighighighighig',
                'Get NFT transfers for address 0x...  in the last 100 blocks',
                'Show me all incoming token transfers to this wallet',
                'What ERC-20 transfers happened from address 0xaaa... to 0xbbb...?',
                'Get all transfers of a specific contract token to this address',
                'Show me all asset transfers (ERC-20 and ERC-721) for this wallet'
            ],
        ),
    ]


def get_nft_skills() -> list[AgentSkill]:
    """NFT ownership and contract data skills."""
    return [
        AgentSkill(
            id='fetch_nfts_owned_by_multichain_addresses',
            name='Fetch NFTs Owned by Multichain Addresses',
            description='Get all NFTs (ERC-721 and ERC-1155) owned by wallet addresses across multiple blockchain networks with automatic spam filtering.',
            tags=['blockchain', 'nft', 'nfts', 'collections', 'multichain', 'erc721', 'erc1155'],
            examples=[
                'What NFTs does wallet 0xjkljkljkljkljkljkljkljkljkljkljkljklj own? ',
                'Show me all NFTs owned by this address on Ethereum and Base',
                'Which NFT collections does this wallet have on Polygon?',
                'Get all NFTs for address 0x... across multiple networks',
                'What NFTs are in this wallet?  Show me collections and details'
            ],
        ),
        AgentSkill(
            id='fetch_nft_contract_data_by_multichain_address',
            name='Fetch NFT Contract Data by Multichain Address',
            description='Get comprehensive NFT contract data and collection information for wallet addresses.  Shows which NFT projects and collections the address has interacted with across networks.',
            tags=['blockchain', 'nft', 'contract', 'collections', 'projects', 'metadata'],
            examples=[
                'What NFT collections does wallet 0xmnomnomnomnomnomnomnomnomnomnomnomnomnomno have tokens from?',
                'Show me all the NFT contracts this address interacts with',
                'Which NFT projects does this wallet have holdings in?',
                'Get the contract data for all NFTs owned by this address',
                'What are the NFT collections and projects for 0x...?'
            ],
        ),
    ]


def get_transaction_execution_skills() -> list[AgentSkill]:
    """Transaction execution and swap skills (requires wallet server)."""
    return [
        AgentSkill(
            id='send_transaction',
            name='Send Transaction via Smart Contract Account',
            description='Send transactions using Smart Contract Accounts (Account Abstraction). Requires AGENT_WALLET_SERVER environment variable to be configured.',
            tags=['blockchain', 'transactions', 'send', 'wallet', 'sca', 'account-abstraction'],
            examples=[
                'Send 0. 1 ETH to 0xpqrpqrpqrpqrpqrpqrpqrpqrpqrpqrpqrpqrpqr',
                'Transfer 100 USDC to this address',
                'Send a transaction to 0x1234567890123456789012345678901234567890',
                'Transfer tokens to this wallet address',
                'Send 1 ETH to 0x.. .'
            ],
        ),
        AgentSkill(
            id='swap_tokens',
            name='Swap Tokens via DEX',
            description='Execute token swaps via DEX protocols (Uniswap V3). Swap between different tokens on the same network.  Requires AGENT_WALLET_SERVER environment variable to be configured.',
            tags=['blockchain', 'swap', 'dex', 'tokens', 'uniswap', 'trading', 'exchange'],
            examples=[
                'Swap 100 USDC for ETH',
                'Exchange 1 ETH for USDC',
                'Can you swap some tokens for me?',
                'Trade 50 USDT for Ethereum',
                'Swap these tokens at the best available rate'
            ],
        ),
    ]


def get_parallel_execution_skill() -> list[AgentSkill]:
    """Parallel tool execution skill."""
    return [
        AgentSkill(
            id='multi_tool_use_parallel',
            name='Run Multiple Tools in Parallel',
            description='Execute multiple Alchemy tools in parallel when appropriate for better performance. Automatically coordinates queries to fetch data from multiple sources simultaneously.',
            tags=['blockchain', 'parallel', 'optimization', 'performance', 'batch'],
            examples=[
                'Get ETH price, BTC price, and my token balances all at once',
                'Show me token prices and transaction history for my wallet',
                'Fetch NFT collections and token balances for this address simultaneously',
                'Get price data and transfer history in one go',
                'Run multiple blockchain queries at the same time'
            ],
        ),
    ]


def get_all_alchemy_skills() -> list[AgentSkill]:
    """Get all Alchemy blockchain tool skills."""
    return (
        get_token_price_skills()
        + get_multichain_token_skills()
        + get_transaction_skills()
        + get_nft_skills()
        + get_transaction_execution_skills()
        + get_parallel_execution_skill()
    )