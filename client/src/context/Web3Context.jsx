import React, { createContext, useContext, useState, useEffect } from 'react';
import { ethers } from 'ethers';

const Web3Context = createContext();

export const useWeb3 = () => useContext(Web3Context);

export const Web3Provider = ({ children }) => {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);

  useEffect(() => {
    if (window.ethereum) {
      const web3Provider = new ethers.BrowserProvider(window.ethereum);
      setProvider(web3Provider);
      
      window.ethereum.on('accountsChanged', (accounts) => {
        if (accounts.length > 0) {
          setAccount(accounts[0]);
        } else {
          setAccount(null);
        }
      });
    }
  }, []);

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert("Please install MetaMask to use Web3 features.");
      return;
    }
    try {
      if (provider) {
        const accounts = await provider.send("eth_requestAccounts", []);
        setAccount(accounts[0]);
        const web3Signer = await provider.getSigner();
        setSigner(web3Signer);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Web3Context.Provider value={{ account, connectWallet, provider, signer }}>
      {children}
    </Web3Context.Provider>
  );
};
