// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract CryptoExchange is ReentrancyGuard {
    IERC20 public token;
    uint256 public rate; // Number of tokens per 1 ETH

    event TokensPurchased(address buyer, uint256 amountOfETH, uint256 amountOfTokens);
    event TokensSold(address seller, uint256 amountOfTokens, uint256 amountOfETH);

    constructor(address _token, uint256 _rate) {
        token = IERC20(_token);
        rate = _rate;
    }

    function buyTokens() public payable nonReentrant {
        require(msg.value > 0, "You need to send some ether");
        uint256 tokenAmount = msg.value * rate;

        require(token.balanceOf(address(this)) >= tokenAmount, "Not enough tokens in the reserve");

        bool sent = token.transfer(msg.sender, tokenAmount);
        require(sent, "Failed to transfer token to user");

        emit TokensPurchased(msg.sender, msg.value, tokenAmount);
    }

    function sellTokens(uint256 _amount) public nonReentrant {
        require(_amount > 0, "Amount must be greater than zero");
        require(token.balanceOf(msg.sender) >= _amount, "Insufficient token balance");

        uint256 ethAmount = _amount / rate;
        require(address(this).balance >= ethAmount, "Contract has insufficient ETH");

        bool sentToken = token.transferFrom(msg.sender, address(this), _amount);
        require(sentToken, "Failed to transfer tokens from user");

        (bool sentEth, ) = payable(msg.sender).call{value: ethAmount}("");
        require(sentEth, "Failed to send ETH to user");

        emit TokensSold(msg.sender, _amount, ethAmount);
    }

    // Allow the owner to fund the contract with tokens
    function fundExchange() public payable {}
}
