// SPDX-License-Identifier: MIT
pragma solidity ^0.8.17;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract CURV is ERC20, Ownable {
    uint256 public immutable basePrice;
    uint256 public immutable slope; 

    event Bought(address indexed buyer, uint256 ethSpent, uint256 tokensMinted);
    event Sold(address indexed seller, uint256 tokensBurned, uint256 ethReturned);

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 initialSupply_, 
        uint256 basePrice_,
        uint256 slope_ 
    ) ERC20(name_, symbol_) Ownable(msg.sender){
        require(basePrice_ > 0 || slope_ > 0, "basePrice or slope required");
        basePrice = basePrice_;
        slope = slope_;

        if (initialSupply_ > 0) {
            _mint(msg.sender, initialSupply_);
        }
    }

    function currentPrice() public view returns (uint256) {
        return priceAt(totalSupply());
    }

    function priceAt(uint256 supply_) public view returns (uint256) {
        return basePrice + (slope * supply_) / (10**18);
    }

    function estimateTokensForEth(uint256 ethAmount) external view returns (uint256) {
        return _solveBuyAmount(ethAmount, totalSupply());
    }

    function estimateEthForTokens(uint256 tokenAmount) external view returns (uint256) {
        require(tokenAmount > 0, "tokenAmount>0");
        uint256 S = totalSupply();
        require(tokenAmount <= S, "tokenAmount>totalSupply");

        uint256 b = basePrice;
        uint256 m = slope;
        uint256 delta = tokenAmount; 

        uint256 part1 = mulDivFixed(b, delta);

        uint256 part2 = mulDivFixed(mulDivFixed(m, S), delta);

        uint256 deltaSq = mulDivFixed(delta, delta);
        uint256 part3 = (m * deltaSq) / (2 * (10**18));

        uint256 refund = part1 + part2 - part3;
        return refund;
    }

    function buy() external payable returns (uint256 tokensMinted) {
        require(msg.value > 0, "send ETH to buy");
        uint256 S = totalSupply();
        uint256 eth = msg.value;

        tokensMinted = _solveBuyAmount(eth, S);
        require(tokensMinted > 0, "insufficient-eth-for-minimum-token");

        _mint(msg.sender, tokensMinted);
        emit Bought(msg.sender, eth, tokensMinted);
        return tokensMinted;
    }

    function sell(uint256 tokenAmount) external returns (uint256 ethReturned) {
        require(tokenAmount > 0, "tokenAmount>0");
        require(balanceOf(msg.sender) >= tokenAmount, "insufficient balance");

        uint256 S = totalSupply();
        require(tokenAmount <= S, "tokenAmount>totalSupply");

        // compute refund
        uint256 b = basePrice;
        uint256 m = slope;
        uint256 delta = tokenAmount;

        uint256 part1 = mulDivFixed(b, delta);
        uint256 part2 = mulDivFixed(mulDivFixed(m, S - delta), delta);
        uint256 deltaSq = mulDivFixed(delta, delta);
        uint256 part3 = (m * deltaSq) / (2 * (10**18));

        ethReturned = part1 + part2 - part3;

        _burn(msg.sender, tokenAmount);

        (bool ok, ) = msg.sender.call{value: ethReturned}('');
        require(ok, "ETH transfer failed");

        emit Sold(msg.sender, tokenAmount, ethReturned);
        return ethReturned;
    }


    function mulDivFixed(uint256 a, uint256 b) internal pure returns (uint256) {
        return (a * b) / (10**18);
    }

    function _solveBuyAmount(uint256 ethAmount, uint256 S) internal view returns (uint256) {
        uint256 b = basePrice;
        uint256 m = slope;
        if (m == 0) {
            return (ethAmount * (10**18)) / b;
        }
        uint256 mS = mulDivFixed(m, S);
        uint256 bplus = b + mS;
        uint256 bCoeff = 2 * bplus;
        uint256 disc1 = bCoeff * bCoeff;
        uint256 disc2 = 8 * m * ethAmount;
        uint256 discr = disc1 + disc2;
        uint256 root = _sqrt(discr);
        require(root > bCoeff, "insufficient-eth-to-cover-price");
        uint256 numer = root - bCoeff;
        uint256 denom = 2 * m;
        uint256 delta = (numer * (10**18)) / denom;

        return delta;
    }

    // Babylonian sqrt
    function _sqrt(uint256 y) internal pure returns (uint256 z) {
        if (y == 0) return 0;
        uint256 x = y / 2 + 1;
        z = y;
        while (x < z) {
            z = x;
            x = (y / x + x) / 2;
        }
    }

    receive() external payable {}
}