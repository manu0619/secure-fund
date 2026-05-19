import Web3 from 'web3';

let web3;
if (typeof window !== 'undefined' && typeof window.ethereum !== 'undefined') {
  // Use the injected provider (MetaMask) for read-only operations
  // Wallet connection is only triggered when user clicks "Connect"
  web3 = new Web3(window.ethereum);
} else if (typeof window !== 'undefined' && typeof window.web3 !== 'undefined') {
  web3 = new Web3(window.web3.currentProvider);
} else {
  console.log('a');
  //const provider = new Web3.providers.HttpProvider('HTTP://127.0.0.1:7545');
  const provider = new Web3.providers.HttpProvider(
    'https://avalanche-fuji.infura.io/v3/9c202c23cfbd4cef83b89d85af52521f'
  );
  web3 = new Web3(provider);
}

export default web3;
