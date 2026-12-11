import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    // Addresses of the previous website, so existing links and search results keep working.
    const old: [string, string][] = [
      ["/about", "/en/about"],
      ["/services", "/en/services"],
      ["/services/ultrasonography", "/en/services#scans"],
      ["/services/genetics-study", "/en/genetics"],
      ["/services/procedure", "/en/services#procedures"],
      ["/services/:path+", "/en/services"],
      ["/gallery", "/en/gallery"],
      ["/blogs", "/en/health-library"],
      ["/blogs/amniocentesis", "/en/health-library/amniocentesis-and-cvs"],
      ["/blogs/thalassemia-blog", "/en/health-library/thalassaemia-and-sickle-cell"],
      ["/blogs/raised-nt-scan", "/en/health-library/raised-nt-scan"],
      ["/blogs/female-infertility", "/en/health-library/female-infertility"],
      ["/blogs/test", "/en/health-library/recurrent-pregnancy-loss"],
      ["/blogs/genetic-ultrasound", "/en/health-library/genetic-ultrasound"],
      ["/blogs/:path+", "/en/health-library"],
      ["/booking", "/en/contact#appointment"],
      ["/privacypolicy", "/en/privacy"],
      ["/terms&conditions", "/en/terms"],
    ];
    return [
      { source: "/", destination: "/en", permanent: false },
      ...old.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default nextConfig;
