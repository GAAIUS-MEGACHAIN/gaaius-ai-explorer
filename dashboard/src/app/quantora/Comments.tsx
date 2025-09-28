import React, { useEffect, useState, ChangeEvent } from "react";
import { List, Input, Button, message } from "antd";
import api from "app/api";

interface Comment {
  user_id: string;
  created_at: string;
  body: string;
}

interface CommentsProps {
  target: string;
}

export function Comments({ target }: CommentsProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [body, setBody] = useState<string>("");
  useEffect(() => {
    api.get(`/community/comments/${target}`).then((r) => {
      // Use AxiosResponse type assertion for robust typing
      setComments((r as { data: unknown }).data as Comment[]);
    });
  }, [target]);

  const submit = async () => {
    await api.post("/community/comment", { target, body });
    setBody(""); message.success("Comment posted!");
    const r = await api.get(`/community/comments/${target}`);
    setComments((r as { data: unknown }).data as Comment[]);
  };

  return (
    <div>
      <Input.TextArea rows={3} value={body} onChange={(e: ChangeEvent<HTMLTextAreaElement>) => setBody(e.target.value)} />
      <Button onClick={submit} disabled={!body}>Submit</Button>
      <List
        dataSource={comments}
        renderItem={(item: Comment) => (
          <List.Item>
            <b>{item.user_id}</b> <span style={{ color: "#888" }}>{item.created_at}</span>
            <div>{item.body}</div>
          </List.Item>
        )}
      />
    </div>
  );
}
