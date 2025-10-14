// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

/**
 * @title BlockPoll - A Decentralized Voting System
 * @dev Only the contract owner can add candidates.
 *      Each voter (address) can vote once.
 *      Results are public and can be fetched anytime.
 */

contract BlockPoll {
    address public owner; // admin

    struct Candidate {
        uint256 id;
        string name;
        uint256 voteCount;
    }

    Candidate[] public candidates;
    mapping(address => bool) public hasVoted;

    // -----------------------Events-------------------------
    event CandidateAdded(uint256 id, string name);
    event Voted(address indexed voter, uint256 candidateId);

    // -----------------------Modifiers-----------------------
    modifier onlyOwner() {
        require(msg.sender == owner, "Only Owner can call this function");
        _;
    }
    modifier validCandidate(uint256 _candidateId) {
        require(_candidateId < candidates.length, "INVALID CANDIDATE ID");
        _;
    }

    constructor() {
        owner = msg.sender;
    }

    // ---------------------OWNER FUNCTIONS----------------------
    function addCandidate(string memory _name) external onlyOwner {
        require(bytes(_name).length > 0, "Candidate Name can't be empty");

        uint256 id = candidates.length;
        candidates.push(Candidate(id, _name, 0));

        emit CandidateAdded(id, _name);
    }

    // ---------------------PUBLIC FUNCTIONS ---------------------

    function vote(uint256 _candidateId) external validCandidate(_candidateId) {
        require(!hasVoted[msg.sender], "You have already voted!!!");

        candidates[_candidateId].voteCount += 1;
        hasVoted[msg.sender] = true;

        emit Voted(msg.sender, _candidateId);
    }

    // ------------------ View Functions ------------------------

    function getCandidates() external view returns (Candidate[] memory) {
        return candidates;
    }

    function getTotalVotes(uint256 _candidateId) external view validCandidate(_candidateId) returns (uint256) {
        return candidates[_candidateId].voteCount;
    }

    function getCandidateCount() external view returns(uint256){
        return candidates.length;
    }

    // -------------------- ADMIN UTILITIES --------------------

    /**
     * @dev Transfers ownership to a new address (optional)
     */
    function transferOwnership(address _newOwner) external onlyOwner {
        require(_newOwner != address(0), "Invalid new owner address");
        owner = _newOwner;
    }
}
