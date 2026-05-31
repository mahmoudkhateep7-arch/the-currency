import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'unsplash.com' },
      { protocol: 'https', hostname: 'cdn.dummyjson.com' },
      { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
      { protocol: 'https', hostname: 'image.tmdb.org' },
      { protocol: 'http', hostname: 'i.ytimg.com' },
      { protocol: 'https', hostname: 'forkify-api.herokuapp.com' },





    ]


  }
};

export default nextConfig;
