import { useEffect, useState } from "react";
import { supabase } from "../../../../lib/supabaseClient";

function ContactContent() {
  const [blocks, setBlocks] = useState([]);

  useEffect(() => {
    const fetchBlocks = async () => {
      const { data, error } = await supabase
        .from("content_blocks")
        .select("*")
        .like("key", "contact_%")
        .order("key");
      if (!error) setBlocks(data);
    };
    fetchBlocks();
  }, []);

  const handleUpdate = async (id, newBody) => {
    const { error } = await supabase
      .from("content_blocks")
      .update({ body: newBody })
      .eq("id", id);

    if (!error) {
      setBlocks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, body: newBody } : b))
      );
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Contact Page Content Blocks</h1>
      <div className="space-y-6">
        {blocks.map((block) => (
          <div key={block.id} className="p-4 border rounded">
            <h2 className="font-semibold">{block.title}</h2>
            <textarea
              className="w-full border rounded p-2 mt-2"
              value={block.body || ""}
              onChange={(e) => handleUpdate(block.id, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default ContactContent;
