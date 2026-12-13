// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
contract MonJeton is ERC20 {
constructor(uint256 offre) ERC20("TekUp Token", "TKP") {
_mint(msg.sender, offre * 10 ** decimals());
}
}