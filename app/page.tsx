"use client";

import React, { useState, useEffect } from "react";

// Swift Blue Tick
const MetaBlueTick = () => (
  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] ml-1 fill-[#0866ff] inline-block">
    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm5.2 8.2l-6 6a1 1 0 01-1.4 0l-3-3a1 1 0 111.4-1.4L10.5 14.1l5.3-5.3a1 1 0 111.4 1.4z" />
  </svg>
);

export default function Home() {
  const [postText, setPostText] = useState("");
  const [activeTab, setActiveTab] = useState("For you");

  const [posts, setPosts] = useState([
    {
      id: "ai-1",
      user: "Swift AI",
      handle: "@swift_ai",
      content:
        "Breaking: AI technology is evolving faster than ever! Stay tuned for more world updates. 🌍",
      verified: true,
      time: "2m",
      views: "1.2M",
    },
  ]);

  useEffect(() => {
    const newsUpdates = [
      "World News: Tech giants are announcing new sustainable energy goals. 🔋",
      "Global Update: New space exploration mission scheduled for next month. 🚀",
      "Economic Alert: Global markets showing positive trends this morning. 📈",
      "Swift AI Update: New features are being rolled out to all users today! ✨",
    ];

    const interval = setInterval(() => {
      const randomNews =
        newsUpdates[Math.floor(Math.random() * newsUpdates.length)];

      const aiPost = {
        id: Date.now().toString(),
        user: "Swift AI",
        handle: "@swift_ai",
        content: randomNews,
        verified: true,
        time: "Just now",
        views: "500K",
      };

      setPosts((prev) => [aiPost, ...prev]);
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const handlePost = () => {
    if (!postText.trim()) return;

    const newPost = {
      id: Date.now().toString(),
      user: "Yasir Afridi",
      handle: "@yasirafghanii",
      content: postText,
      verified: true,
      time: "1s",
      views: "1",
    };

    setPosts((prev) => [newPost, ...prev]);
    setPostText("");
  };

  return (
    <div className="flex min-h-screen bg-black text-[#e7e9ea] justify-center font-sans antialiased">
      <div className="flex w-full max-w-[1250px]">

        {/* Left Sidebar */}
        <div className="w-[275px] border-r border-[#2f3336] p-2 flex flex-col sticky top-0 h-screen">

          {/* Swift Logo */}
          <div className="p-3 mb-2 text-2xl font-bold text-white hover:bg-[#181818] w-fit rounded-full cursor-pointer transition">
            Swift
          </div>

          <nav className="space-y-1">
            {[
              "Home",
              "Explore",
              "Notifications",
              "Messages",
              "Grok",
              "Communities",
              "Premium",
              "Profile",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center space-x-4 p-3 rounded-full cursor-pointer hover:bg-[#181818] transition w-fit pr-8"
              >
                <span className="text-xl">
                  {item === "Home"
                    ? "🏠"
                    : item === "Explore"
                    ? "🔍"
                    : "📄"}
                </span>

                <span className="text-xl hidden xl:inline">{item}</span>
              </div>
            ))}
          </nav>

          <button className="bg-[#0866ff] text-white w-[90%] py-3 mt-4 rounded-full font-bold text-lg hover:bg-[#0756d6] transition">
            Post
          </button>
        </div>

        {/* Center Feed */}
        <div className="w-[600px] border-r border-[#2f3336]">

          {/* Top Tabs */}
          <div className="sticky top-0 bg-black/60 backdrop-blur-md border-b border-[#2f3336] z-10 flex">

            <div
              onClick={() => setActiveTab("For you")}
              className="flex-1 text-center py-4 cursor-pointer hover:bg-[#181818] transition relative"
            >
              <span
                className={`font-bold ${
                  activeTab === "For you"
                    ? "text-white"
                    : "text-[#71767b]"
                }`}
              >
                For you
              </span>

              {activeTab === "For you" && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-[#0866ff] rounded-full"></div>
              )}
            </div>

            <div
              onClick={() => setActiveTab("Following")}
              className="flex-1 text-center py-4 cursor-pointer hover:bg-[#181818] transition relative"
            >
              <span
                className={`font-bold ${
                  activeTab === "Following"
                    ? "text-white"
                    : "text-[#71767b]"
                }`}
              >
                Following
              </span>

              {activeTab === "Following" && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-14 h-1 bg-[#0866ff] rounded-full"></div>
              )}
            </div>
          </div>

          {/* Post Box */}
          <div className="p-4 border-b border-[#2f3336] flex space-x-3">
            <div className="w-10 h-10 bg-[#0866ff] rounded-full flex items-center justify-center font-bold">
              Y
            </div>

            <div className="flex-1">
              <textarea
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                className="w-full bg-transparent text-xl outline-none resize-none placeholder-[#71767b] mt-2"
                placeholder="What is happening?!"
                rows={2}
              />

              <div className="flex justify-between items-center pt-3 border-t border-[#2f3336]">
                <div className="flex space-x-3 text-[#0866ff] text-lg cursor-pointer">
                  <span>🖼️</span>
                  <span>📊</span>
                  <span>😊</span>
                  <span>📍</span>
                </div>

                <button
                  onClick={handlePost}
                  disabled={!postText.trim()}
                  className="bg-[#0866ff] text-white px-5 py-1.5 rounded-full font-bold disabled:opacity-50 hover:bg-[#0756d6] transition"
                >
                  Post
                </button>
              </div>
            </div>
          </div>

          {/* Posts List */}
          <div className="divide-y divide-[#2f3336]">
            {posts.map((post) => (
              <div
                key={post.id}
                className="p-4 hover:bg-[#080808] transition cursor-pointer"
              >
                <div className="flex space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${
                      post.user === "Swift AI"
                        ? "bg-gradient-to-tr from-blue-600 to-purple-600"
                        : "bg-gray-700"
                    }`}
                  >
                    {post.user.charAt(0)}
                  </div>

                  <div className="w-full">
                    <div className="flex items-center space-x-1">
                      <span className="font-bold hover:underline">
                        {post.user}
                      </span>

                      {post.verified && <MetaBlueTick />}

                      <span className="text-[#71767b] text-sm ml-1">
                        {post.handle} · {post.time}
                      </span>
                    </div>

                    <p className="mt-1 text-[15px] leading-relaxed">
                      {post.content}
                    </p>

                    <div className="mt-3 flex justify-between text-[#71767b] max-w-[420px] text-sm">
                      <span className="hover:text-blue-400">💬 12</span>
                      <span className="hover:text-green-400">🔁 8</span>
                      <span className="hover:text-pink-400">❤️ 45</span>
                      <span className="hover:text-blue-400">
                        📊 {post.views}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-[350px] p-4 hidden lg:block sticky top-0 h-screen">

          <div className="bg-[#16181c] rounded-2xl p-4 border border-[#2f3336] mb-4">
            <h2 className="text-xl font-bold mb-3">
              Subscribe to Premium
            </h2>

            <p className="text-[15px] text-[#71767b] leading-tight mb-3">
              Subscribe to unlock new features and if eligible, receive a
              share of ads revenue.
            </p>

            <button className="bg-[#0866ff] text-white font-bold py-2 px-4 rounded-full">
              Subscribe
            </button>
          </div>

          <div className="bg-[#16181c] rounded-2xl p-4 border border-[#2f3336]">
            <h2 className="text-xl font-bold mb-4">
              What's happening
            </h2>

            <div className="space-y-4">
              <div className="cursor-pointer hover:bg-white/5 p-1 rounded transition">
                <p className="text-[#71767b] text-xs">
                  Trending in Pakistan
                </p>
                <p className="font-bold">#SwiftAI</p>
                <p className="text-[#71767b] text-xs">20.5K posts</p>
              </div>

              <div className="cursor-pointer hover:bg-white/5 p-1 rounded transition">
                <p className="text-[#71767b] text-xs">
                  Technology · Trending
                </p>
                <p className="font-bold">Next.js 16</p>
                <p className="text-[#71767b] text-xs">104K posts</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}