export interface TokenWizardForm {
  name: string;
  symbol: string;
  decimals: number;
  supply: number;
  burnable: boolean;
  mintable: boolean;
  governanceTemplate: string;
  aiTokenomics: string;
  fee: number;
  dynamicPricing: boolean;
}

export interface TokenDeployment {
  id: string;
  address: string;
  owner: string;
  status: "pending" | "deployed" | "failed";
  txHash?: string;
  created: string;
  contractType: string;
}
