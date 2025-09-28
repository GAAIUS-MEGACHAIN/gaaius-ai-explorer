import React, { useEffect, useState } from "react";

export function AddressView({ address }: { address: string }) {
  interface Tx {
    hash: string;
    block_number: number;
    value: string;
    // Add more fields as needed
  }
  const [txs, setTxs] = useState<Tx[]>([]);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState<number>(0);

  useEffect(() => {
    fetch(`/api/address/${address}/txs?page=${page}`)
      .then(r => r.json())
      .then(data => {
        setTxs(data);
        setTotal(data.length);
      });
  }, [address, page]);

  return (
    <div>
      <h2>Transactions for {address}</h2>
      <div>Total transactions: {total}</div>
      <ul>
        {txs.map(tx => (
          <li key={tx.hash}>
            <span>{tx.hash}</span> (block: {tx.block_number}, value: {tx.value})
          </li>
        ))}
      </ul>
      <button disabled={page<=1} onClick={()=>setPage(page-1)}>Prev</button>
      <button disabled={txs.length===0} onClick={()=>setPage(page+1)}>Next</button>
    </div>
  );
}
