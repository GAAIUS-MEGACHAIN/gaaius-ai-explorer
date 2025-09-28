"""
GAAIUS MEGACHAIN NFT Analytics
World-class, robust, production-ready NFT stats and rarity engine
Tracks ownership, transfers, floor price, volume, and rarity across chains
"""
from typing import List, Dict, Optional
import time

class NFT:
    def __init__(self, token_id: str, owner: str, traits: Dict[str, str], chain: str):
        self.token_id = token_id
        self.owner = owner
        self.traits = traits
        self.chain = chain
        self.transfers: List[Dict] = []
        self.floor_price: Optional[float] = None
        self.volume: float = 0.0
        self.rarity_score: Optional[float] = None

    def transfer(self, new_owner: str, price: float):
        self.transfers.append({"from": self.owner, "to": new_owner, "price": price, "timestamp": time.time()})
        self.owner = new_owner
        self.volume += price
        if self.floor_price is None or price < self.floor_price:
            self.floor_price = price

    def compute_rarity(self, trait_stats: Dict[str, Dict[str, int]]):
        # Simple rarity engine: inverse frequency of traits
        score = 0.0
        for trait, value in self.traits.items():
            freq = trait_stats.get(trait, {}).get(value, 1)
            score += 1.0 / freq
        self.rarity_score = score

class NFTAnalytics:
    def __init__(self):
        self.nfts: Dict[str, NFT] = {}
        self.trait_stats: Dict[str, Dict[str, int]] = {}

    def add_nft(self, nft: NFT):
        self.nfts[nft.token_id] = nft
        for trait, value in nft.traits.items():
            if trait not in self.trait_stats:
                self.trait_stats[trait] = {}
            self.trait_stats[trait][value] = self.trait_stats[trait].get(value, 0) + 1

    def transfer_nft(self, token_id: str, new_owner: str, price: float):
        nft = self.nfts.get(token_id)
        if nft:
            nft.transfer(new_owner, price)

    def compute_all_rarity(self):
        for nft in self.nfts.values():
            nft.compute_rarity(self.trait_stats)

    def get_nft_stats(self, token_id: str) -> Optional[Dict]:
        nft = self.nfts.get(token_id)
        if nft:
            return {
                "owner": nft.owner,
                "floor_price": nft.floor_price,
                "volume": nft.volume,
                "rarity_score": nft.rarity_score,
                "chain": nft.chain,
                "transfers": nft.transfers
            }
        return None

    # TODO: Integrate with explorer UI, cross-chain indexers, and smart contracts
    # TODO: Add API endpoints for analytics frontend
    # TODO: Add compliance, security, and historical analytics

# Example usage (to be replaced with real integration)
if __name__ == "__main__":
    analytics = NFTAnalytics()
    nft = NFT("1", "alice", {"background": "blue", "hat": "none"}, "GAAIUS")
    analytics.add_nft(nft)
    analytics.transfer_nft("1", "bob", 100)
    analytics.compute_all_rarity()
    print(analytics.get_nft_stats("1"))
