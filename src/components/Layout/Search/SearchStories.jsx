import React, { useEffect, useState } from "react";
import { API_URL } from "@/constant";
import { Box, Skeleton } from "@mui/material";
import axios from "axios";
import { TypographyTwo } from "@/components/Typographies/TypographyTwo";
import { PostDeetsOne } from "@/components/Typographies/PostDeetsOne";
import Image from "next/image";
import Link from "next/link";

const StorySkeleton = () => (
  <Box sx={{ display: "flex", gap: 2 }}>
    <Skeleton
      variant="rounded"
      width={100}
      height={70}
      sx={{ borderRadius: "5px", flexShrink: 0 }}
    />
    <Box sx={{ width: "100%" }}>
      <Skeleton variant="text" width="90%" height={20} />
      <Skeleton variant="text" width="70%" height={20} />
      <Skeleton variant="text" width="40%" height={16} />
    </Box>
  </Box>
);

export const SearchStories = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    const getData = async () => {
      try {
        const postsRes = await axios.get(
          `${API_URL}/wp-json/custom/v1/posts/format/standard?page=1&per_page=3`,
          { signal: controller.signal },
        );
        setData(postsRes?.data?.data ?? []);
      } catch (err) {
        if (axios.isCancel(err)) return; // request was aborted, ignore
        console.log(err);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    getData();

    // Cleanup: runs when component unmounts
    return () => controller.abort();
  }, []);

  return (
    <Box sx={{ px: 1.5, py: 1.5, borderTop: "2px solid lightgrey" }}>
      <Box sx={{ fontSize: "18px", fontWeight: "bold" }}>More Stories</Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5, pt: 1.5 }}>
        {loading
          ? Array.from({ length: 3 }).map((_, i) => <StorySkeleton key={i} />)
          : data.map((item) => (
              <Box
                sx={{ display: "flex", alignItems: "normal", gap: 2 }}
                key={item.id}
              >
                <Box sx={{ width: "150px" }}>
                  <Link
                    href={`/post/${item?.categories?.[0]?.slug}/${item?.slug}/${item?.id}`}
                  >
                    <Box
                      sx={{
                        position: "relative",
                        overflow: "hidden",
                        height: "70px",
                        width: "100px",
                        borderRadius: "5px",
                        border: "1px solid #d3d3d3",
                      }}
                    >
                      <Image
                        unoptimized
                        src={item?.featured_image || "/images/fallbackTwo.png"}
                        fill
                        sizes="100px"
                        style={{ objectFit: "cover", objectPosition: "center" }}
                        alt={item?.title || ""}
                        title={item?.title || ""}
                      />
                    </Box>
                  </Link>
                </Box>

                <Box sx={{ width: "100%" }}>
                  <TypographyTwo item={item} />
                  <PostDeetsOne item={item} />
                </Box>
              </Box>
            ))}
      </Box>
    </Box>
  );
};
