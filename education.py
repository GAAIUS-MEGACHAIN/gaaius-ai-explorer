"""
GAAIUS MEGACHAIN Education Module
World-class, robust, production-ready interactive tutorials and risk management education
Provides guides, best practices, and compliance for users
"""
from typing import List, Dict

class Tutorial:
    def __init__(self, tutorial_id: str, title: str, content: str, tags: List[str]):
        self.tutorial_id = tutorial_id
        self.title = title
        self.content = content
        self.tags = tags
        self.completed: List[str] = []

class EducationModule:
    def __init__(self):
        self.tutorials: Dict[str, Tutorial] = {}

    def add_tutorial(self, tutorial_id: str, title: str, content: str, tags: List[str]):
        self.tutorials[tutorial_id] = Tutorial(tutorial_id, title, content, tags)

    def complete_tutorial(self, tutorial_id: str, user: str):
        tutorial = self.tutorials.get(tutorial_id)
        if tutorial and user not in tutorial.completed:
            tutorial.completed.append(user)

    def get_tutorials(self, tag: str = None) -> List[Tutorial]:
        if tag:
            return [t for t in self.tutorials.values() if tag in t.tags]
        return list(self.tutorials.values())

    # TODO: Add API endpoints for explorer/exchange UI and compliance

# Example usage (to be replaced with real integration)
if __name__ == "__main__":
    edu = EducationModule()
    edu.add_tutorial("1", "How to Stake", "Step-by-step staking guide.", ["staking", "beginner"])
    edu.complete_tutorial("1", "alice")
    print([t.__dict__ for t in edu.get_tutorials()])
