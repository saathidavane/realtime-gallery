import { useState, useEffect } from "react";
import Layout from "./components/Layout";
import Gallery from "./components/Gallery";
import Feed from "./components/Feed";
function getUser() {
  const saved = localStorage.getItem("user");
  if (saved) return JSON.parse(saved);

  const newUser = {
    name: "User" + Math.floor(Math.random() * 1000),
    color: "#" + Math.floor(Math.random() * 16777215).toString(16),
  };

  localStorage.setItem("user", JSON.stringify(newUser));
  return newUser;
}

function App() {
  const user = getUser();
  const [feed, setFeed] = useState([]);

  function addToFeed(item) {
    setFeed((prev) => [item, ...prev]);
  }

  return (
    <Layout>
      <Gallery onFeedEvent={addToFeed} user={user} />
      <Feed feed={feed} />
    </Layout>
  );
}


export default App;
