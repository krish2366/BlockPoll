import { createContext, useContext, useState, useEffect } from "react";
import { ethers } from "ethers";
import { contractABI, contractAddress } from "../utils/constant";

const BlockPollContext = createContext();

export const BlockPollProvider = ({ children }) =>{
    const [currentAccount, setCurrentAccount] = useState("");
    const [candidates, setCandidates] = useState([]);
    const [hasVoted, setHasVoted] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [votingId, setVotingId] = useState(null);

    const { ethereum } = window;

    const connectWallet = async () =>{
        try {
            if(!ethereum) return alert("Please install MetaMask");

            const accounts = await ethereum.request({method: "eth_requestAccounts"});
            setCurrentAccount(accounts[0]);
        } catch (error) {
            console.error(error);
        }
    }

    const checkIfVoted = async () =>{
        try {
            const provider = new ethers.BrowserProvider(ethereum);
            const contract = new ethers.Contract(contractAddress, contractABI, provider);
            
            const voted = await contract.hasVoted(currentAccount);
            setHasVoted(voted);
        } catch (error) {
            console.error("Error checking vote status:", error);
        }
    }

    const getAllCandidates = async() =>{
        try {
            const provider = new ethers.BrowserProvider(ethereum);
            const blockPollContract = new ethers.Contract(contractAddress, contractABI, provider);

            const candidates = await blockPollContract.getCandidates();
            const formatted = candidates.map((candidate) =>({
                id: Number(candidate.id),
                name: candidate.name,
                voteCount: Number(candidate.voteCount)
            }));
            setCandidates(formatted);

        } catch (error) {
            console.error("Error fetching candidates:", error);
        }
    } 

    const voteCandidate = async (id) =>{
        try {
            if(!ethereum) return alert("Please install MetaMask");
            
            const provider = new ethers.BrowserProvider(ethereum);
            const signer = await provider.getSigner();
            setIsLoading(true);
            setVotingId(id);
            
            
            const contract = new ethers.Contract(contractAddress,contractABI,signer);


            const tx = await contract.vote(id);
            await tx.wait();

            await getAllCandidates();
            await checkIfVoted();

        } catch (error) {
            console.error("Error voting:",error);
        }finally{
            setIsLoading(false);
            setVotingId(null);
        }
    }

    useEffect(() => {
      if (ethereum) {
        connectWallet();
        getAllCandidates();
      }
    }, []);

    useEffect(() => {
      if (ethereum) checkIfVoted();
    }, [currentAccount]);

    return (
        <BlockPollContext.Provider value={{ voteCandidate, candidates, currentAccount, connectWallet, isLoading, hasVoted, votingId }}>
            {children}
        </BlockPollContext.Provider>
    )
}

export const useBlockPoll = () => useContext(BlockPollContext);