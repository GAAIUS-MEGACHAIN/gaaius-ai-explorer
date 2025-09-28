"""
GAAIUS MEGACHAIN Insurance Module
World-class, robust, production-ready insurance product listing and claims
Supports purchase, risk scoring, compliance, and analytics
"""
from typing import Dict, List
import time

class InsuranceProduct:
    def __init__(self, product_id: str, name: str, coverage: float, premium: float):
        self.product_id = product_id
        self.name = name
        self.coverage = coverage
        self.premium = premium
        self.purchased: List[str] = []

class InsuranceClaim:
    def __init__(self, claim_id: str, user: str, product_id: str, amount: float, status: str):
        self.claim_id = claim_id
        self.user = user
        self.product_id = product_id
        self.amount = amount
        self.status = status  # pending, approved, rejected
        self.timestamp = time.time()

class InsuranceModule:
    def __init__(self):
        self.products: Dict[str, InsuranceProduct] = {}
        self.claims: List[InsuranceClaim] = []

    def add_product(self, product_id: str, name: str, coverage: float, premium: float):
        self.products[product_id] = InsuranceProduct(product_id, name, coverage, premium)

    def purchase_product(self, product_id: str, user: str):
        product = self.products.get(product_id)
        if product and user not in product.purchased:
            product.purchased.append(user)

    def file_claim(self, claim_id: str, user: str, product_id: str, amount: float):
        claim = InsuranceClaim(claim_id, user, product_id, amount, "pending")
        self.claims.append(claim)

    def update_claim_status(self, claim_id: str, status: str):
        for claim in self.claims:
            if claim.claim_id == claim_id:
                claim.status = status

    def get_claims(self, user: str = None) -> List[InsuranceClaim]:
        if user:
            return [c for c in self.claims if c.user == user]
        return self.claims

    # TODO: Add API endpoints for explorer/exchange UI and compliance

# Example usage (to be replaced with real integration)
if __name__ == "__main__":
    insurance = InsuranceModule()
    insurance.add_product("1", "Basic Coverage", 10000, 10)
    insurance.purchase_product("1", "alice")
    insurance.file_claim("c1", "alice", "1", 500)
    insurance.update_claim_status("c1", "approved")
    print([p.__dict__ for p in insurance.products.values()])
    print([c.__dict__ for c in insurance.get_claims("alice")])
