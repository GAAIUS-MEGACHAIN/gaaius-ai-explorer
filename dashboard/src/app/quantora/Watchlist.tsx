import React, { useEffect, useState, ChangeEvent } from "react";
import { List, Input, Button } from "antd";
import api from "app/api";

export const Watchlist: React.FC = () => {
  const [addresses, setAddresses] = useState<string[]>([]);
  const [input, setInput] = useState<string>("");
  useEffect(() => {
    api.get("/analytics/watchlist").then((r) => {
      setAddresses((r as { data: unknown }).data as string[]);
    });
  }, []);
  const add = () => {
    api.post("/analytics/watchlist", { address: input }).then(() => setAddresses([...addresses, input]));
    setInput("");
  };
  return (
    <>
      <Input value={input} onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)} placeholder="Address" />
      <Button onClick={add}>Add</Button>
      <List dataSource={addresses} renderItem={(item: string) => <List.Item>{item}</List.Item>} />
    </>
  );
};
