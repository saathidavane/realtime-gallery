import { useEffect, useState } from "react";

export default function Gallery({ onFeedEvent, user }) {
  const [images, setImages] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  const [page, setPage] = useState(1);
const [loading, setLoading] = useState(false);
const EMOJIS = ["❤️", "😂", "🔥", "😍", "😮", "😢", "👏", "👍"];
const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  // ✅ Close modal on ESC key
  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedImage(null);
      }
    }

    if (selectedImage) {
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedImage]);

  // Emoji reactions (local)
  const [reactions, setReactions] = useState(() => {
    const saved = localStorage.getItem("reactions");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("reactions", JSON.stringify(reactions));
  }, [reactions]);

  // Comments (local)
  const [comments, setComments] = useState(() => {
    const saved = localStorage.getItem("comments");
    return saved ? JSON.parse(saved) : {};
  });

  const [commentText, setCommentText] = useState("");

  useEffect(() => {
    localStorage.setItem("comments", JSON.stringify(comments));
  }, [comments]);

  // Fetch images
  useEffect(() => {
    async function fetchImages() {
      setLoading(true);
  
      const res = await fetch(
        `https://api.unsplash.com/photos?page=${page}&per_page=12&client_id=${import.meta.env.VITE_UNSPLASH_KEY}`
      );
      const data = await res.json();
  
      setImages((prev) => [...prev, ...data]);
      setLoading(false);
    }
  
    fetchImages();
  }, [page]);
  useEffect(() => {
    function handleScroll() {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 200;
  
      if (nearBottom && !loading) {
        setPage((prev) => prev + 1);
      }
    }
  
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading]);
  
//function reactions
  function handleReact(emoji) {
    if (!selectedImage) return;

    const imageId = selectedImage.id;

    setReactions((prev) => ({
      ...prev,
      [imageId]: {
        ...prev[imageId],
        [emoji]: (prev[imageId]?.[emoji] || 0) + 1,
      },
    }));

    onFeedEvent({
        type: "reaction",
        emoji,
        imageId,
        user,
        time: Date.now(),
      });
      
  }
//function commnt
  function handleAddComment() {
    if (!commentText.trim() || !selectedImage) return;

    const imageId = selectedImage.id;

    setComments((prev) => ({
      ...prev,
      [imageId]: [...(prev[imageId] || []), { text: commentText }],
    }));

    onFeedEvent({
        type: "comment",
        imageId,
        text: commentText,
        user,
        time: Date.now(),
      });
      

    setCommentText("");
  }

  return (
    <div className="w-2/3 p-4 overflow-y-auto">
      <h2 className="text-xl font-semibold mb-4">Gallery</h2>

      <div className="grid grid-cols-3 gap-4">
        {images.map((img) => (
          <img
            key={img.id}
            src={img.urls.small}
            alt={img.alt_description}
            className="rounded-lg object-cover h-40 w-full cursor-pointer transition-transform hover:scale-105"
            onClick={() => setSelectedImage(img)}
          />
        ))}
      </div>
      {loading && (
  <p className="text-center text-gray-500 mt-4">
    Loading more images...
  </p>
)}

      {selectedImage && (
        <div
        className="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
        onClick={() => setSelectedImage(null)}
      >
      
      <div
  className="bg-white rounded-xl p-4 max-w-3xl w-full relative shadow-lg max-h-[90vh] overflow-y-auto"
  onClick={(e) => e.stopPropagation()}
>


            <button
              className="absolute top-2 right-2 text-gray-500"
              onClick={() => setSelectedImage(null)}
            >
              ✕
            </button>

            <img
  src={selectedImage.urls.regular}
  alt={selectedImage.alt_description}
  className="w-full max-h-[60vh] object-contain rounded"
/>


<div className="flex gap-4 mt-4 items-center">
  {EMOJIS.slice(0, 3).map((emoji) => (
    <button
      key={emoji}
      onClick={() => handleReact(emoji)}
      className="text-2xl"
    >
      {emoji}
      <span className="ml-1 text-sm">
        {reactions[selectedImage.id]?.[emoji] || 0}
      </span>
    </button>
  ))}

  {/* Emoji Picker Toggle */}
  <button
    onClick={() => setShowEmojiPicker((prev) => !prev)}
    className="text-xl border rounded px-2 py-1"
  >
    +
  </button>
</div>
{showEmojiPicker && (
  <div className="mt-3 grid grid-cols-6 gap-2 bg-gray-100 p-3 rounded">
    {EMOJIS.map((emoji) => (
      <button
        key={emoji}
        onClick={() => {
          handleReact(emoji);
          setShowEmojiPicker(false);
        }}
        className="text-2xl hover:scale-110 transition"
      >
        {emoji}
      </button>
    ))}
  </div>
)}


            <div className="mt-6">
              <h3 className="font-semibold mb-2">Comments</h3>

              <div className="space-y-2 mb-3 max-h-40 overflow-y-auto">
                {(comments[selectedImage.id] || []).map((c, i) => (
                  <div
                    key={i}
                    className="bg-gray-100 p-2 rounded text-sm"
                  >
                    {c.text}
                  </div>
                ))}
              </div>

              <div className="flex gap-2">
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment..."
                  className="flex-1 border rounded px-2 py-1 text-sm"
                />
                <button
                  onClick={handleAddComment}
                  className="bg-blue-600 text-white px-3 rounded text-sm"
                >
                  Post
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
