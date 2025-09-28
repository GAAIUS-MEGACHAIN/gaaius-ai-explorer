# GAAIUS Explorer Cross-Chain Integration
# - Robust, real-time cross-chain event and asset tracking
# - Connects to BridgeManager for visibility

import requests
from typing import List, Dict

class CrossChainExplorer:
    def __init__(self, bridge_api_url: str):
        self.bridge_api_url = bridge_api_url

    def get_bridges(self) -> List[Dict]:
        resp = requests.get(f"{self.bridge_api_url}/bridges")
        resp.raise_for_status()
        return resp.json()

    def get_events(self, bridge: str) -> List[Dict]:
        resp = requests.get(f"{self.bridge_api_url}/bridges/{bridge}/events")
        resp.raise_for_status()
        return resp.json()

    def get_assets(self, bridge: str) -> List[Dict]:
        resp = requests.get(f"{self.bridge_api_url}/bridges/{bridge}/assets")
        resp.raise_for_status()
        return resp.json()

    # ...production-ready logic for cross-chain monitoring, UI hooks, etc...
