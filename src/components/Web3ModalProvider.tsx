import { createWeb3Modal, defaultConfig } from '@web3modal/ethers/react'

const projectId = '4ccaf28da6d1f0ea3f3a093edec3fb8a'

const mainnet = {
  chainId: 1,
  name: 'Ethereum',
  currency: 'ETH',
  explorerUrl: 'https://etherscan.io',
  rpcUrl: 'https://cloudflare-eth.com'
}

const bsc = {
  chainId: 56,
  name: 'BNB Smart Chain',
  currency: 'BNB',
  explorerUrl: 'https://bscscan.com',
  rpcUrl: 'https://rpc.ankr.com/bsc'
}

const polygon = {
  chainId: 137,
  name: 'Polygon',
  currency: 'MATIC',
  explorerUrl: 'https://polygonscan.com',
  rpcUrl: 'https://polygon-rpc.com'
}

const metadata = {
  name: 'Web3 Checkout',
  description: 'Pay with Crypto via Web3Modal',
  url: 'https://mywebsite.com',
  icons: ['https://avatars.mywebsite.com/']
}

export const web3Modal = createWeb3Modal({
  ethersConfig: defaultConfig({ metadata }),
  chains: [mainnet, bsc, polygon],
  projectId
})

export function Web3ModalProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
