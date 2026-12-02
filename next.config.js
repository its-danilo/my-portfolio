/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { unoptimized: true },
  // 02/12: the camera, TVBox Lab and Pico W pages became sections of /smart-home; old links keep working.
  async redirects() {
    return [
      { source: '/camera', destination: '/smart-home#camera', permanent: true },
      { source: '/tvbox-lab', destination: '/smart-home#servidor', permanent: true },
    ];
  },
};

module.exports = nextConfig;
