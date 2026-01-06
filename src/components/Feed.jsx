export default function Feed({ feed }) {
    return (
      <div className="w-1/4 p-4 border-l bg-white overflow-y-auto">
        <h2 className="text-xl font-semibold mb-4">Live Feed</h2>
  
        {feed.length === 0 && (
          <p className="text-sm text-gray-400">No activity yet</p>
        )}
  
        <ul className="space-y-2 text-sm">
          {feed.map((item) => (
            <li
              key={item.time}
              className="bg-gray-100 p-2 rounded shadow-sm flex gap-2 items-start"
            >
              <span
                className="w-2 h-2 rounded-full mt-1"
                style={{ backgroundColor: item.user.color }}
              />
              <span>
                <strong>{item.user.name}</strong>{" "}
                {item.type === "reaction" && <>reacted {item.emoji}</>}
                {item.type === "comment" && <>added a comment</>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  