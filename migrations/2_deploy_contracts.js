var DappToken02 = artifacts.require("./DappToken02.sol");
var DappToken02Sale = artifacts.require("./DappToken02Sale.sol");

module.exports = function(deployer) {
  deployer.deploy(DappToken02, 1000000).then(function() {
    var tokenPrice = 1000000000000000; // in wei = 0.001 ETH
    return deployer.deploy(DappToken02Sale, DappToken02.address, tokenPrice);
  }).then(function() {
    // Transfer tokens to the sale contract
    return DappToken02.deployed().then(function(tokenInstance) {
      return tokenInstance.transfer(DappToken02Sale.address, 750000);
    });
  });
};