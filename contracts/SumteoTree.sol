// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/extensions/ERC721URIStorage.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/Counters.sol";

contract SumteoTree is ERC721URIStorage, Ownable {
    using Counters for Counters.Counter;
    Counters.Counter private _tokenIds;

    // Mapping from token ID to proof of reading data
    mapping(uint256 => string) public readingProofs;

    event TreeMinted(address indexed reader, uint256 indexed tokenId, string proofData);

    constructor() ERC721("Sumteo Reading Tree", "SUMTREE") Ownable() {}

    function mintTree(string memory tokenURI, string memory proofData) public returns (uint256) {
        _tokenIds.increment();
        uint256 newItemId = _tokenIds.current();

        _mint(msg.sender, newItemId);
        _setTokenURI(newItemId, tokenURI);
        readingProofs[newItemId] = proofData;

        emit TreeMinted(msg.sender, newItemId, proofData);

        return newItemId;
    }

    function getProof(uint256 tokenId) public view returns (string memory) {
        require(_exists(tokenId), "SumteoTree: Proof query for nonexistent token");
        return readingProofs[tokenId];
    }
}
