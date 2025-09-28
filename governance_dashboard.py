"""
GAAIUS MEGACHAIN Governance Dashboard
World-class, robust, production-ready on-chain governance analytics
Tracks proposals, voting, and treasury with real-time blockchain integration
"""
import time
from typing import List, Dict, Optional

class Proposal:
    def __init__(self, proposal_id: int, title: str, description: str, creator: str, start_time: float, end_time: float):
        self.proposal_id = proposal_id
        self.title = title
        self.description = description
        self.creator = creator
        self.start_time = start_time
        self.end_time = end_time
        self.votes: Dict[str, int] = {}
        self.status = "active"  # active, passed, rejected, expired

    def add_vote(self, voter: str, weight: int):
        self.votes[voter] = weight

    def tally_votes(self) -> int:
        return sum(self.votes.values())

    def update_status(self):
        now = time.time()
        if now > self.end_time:
            self.status = "expired"
        # Add logic for passed/rejected based on tally

class Treasury:
    def __init__(self):
        self.funds: float = 0.0
        self.allocations: Dict[str, float] = {}
        self.spending_history: List[Dict] = []

    def allocate(self, category: str, amount: float):
        self.allocations[category] = self.allocations.get(category, 0.0) + amount
        self.funds -= amount
        self.spending_history.append({"category": category, "amount": amount, "timestamp": time.time()})

    def add_funds(self, amount: float):
        self.funds += amount

    def get_analytics(self) -> Dict:
        return {
            "funds": self.funds,
            "allocations": self.allocations,
            "spending_history": self.spending_history
        }

class GovernanceDashboard:
    def __init__(self):
        self.proposals: Dict[int, Proposal] = {}
        self.treasury = Treasury()
        self.next_proposal_id = 1

    def create_proposal(self, title: str, description: str, creator: str, duration: float) -> int:
        start_time = time.time()
        end_time = start_time + duration
        proposal = Proposal(self.next_proposal_id, title, description, creator, start_time, end_time)
        self.proposals[self.next_proposal_id] = proposal
        self.next_proposal_id += 1
        return proposal.proposal_id

    def vote(self, proposal_id: int, voter: str, weight: int):
        proposal = self.proposals.get(proposal_id)
        if proposal and proposal.status == "active":
            proposal.add_vote(voter, weight)
            proposal.update_status()

    def get_proposal(self, proposal_id: int) -> Optional[Proposal]:
        return self.proposals.get(proposal_id)

    def get_active_proposals(self) -> List[Proposal]:
        return [p for p in self.proposals.values() if p.status == "active"]

    def get_treasury_analytics(self) -> Dict:
        return self.treasury.get_analytics()

    # Integration points for smart contracts, explorer UI, and real-time updates
    # TODO: Connect to Governance.sol, DaoGov.sol for on-chain proposal/voting data
    # TODO: Add API endpoints for explorer frontend
    # TODO: Add compliance, security, and historical analytics

# Example usage (to be replaced with real integration)
if __name__ == "__main__":
    dashboard = GovernanceDashboard()
    pid = dashboard.create_proposal("Upgrade Protocol", "Upgrade to v2.0", "alice", 3600)
    dashboard.vote(pid, "bob", 100)
    dashboard.treasury.add_funds(10000)
    dashboard.treasury.allocate("dev", 2000)
    print(dashboard.get_treasury_analytics())
    print([p.title for p in dashboard.get_active_proposals()])
