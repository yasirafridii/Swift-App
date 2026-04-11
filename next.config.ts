/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Ye line APK banane ke liye sabse zaroori hai
  images: {
    unoptimized: true, // Is se images slow internet par bhi foran load hongi
  },
};

export default nextConfig;