#!/bin/bash
source .env
forge create --rpc-url worldland_testnet \
  --private-key $PRIVATE_KEY \
  contracts/SumteoTree.sol:SumteoTree
