import { Box, Card, CardContent } from "@mui/material";
import Image from "next/image";
import React from "react";
import { TypographyTwo } from "../Typographies/TypographyTwo";
import { PostDeetsOne } from "../Typographies/PostDeetsOne";
import { SubheadingTwo } from "../Typographies/SubheadingTwo";
import { EXCLUDEDCATEGORIES } from "@/constant";

export const NewsCard = ({ news }) => {
  const filteredCategory = news?.categories?.filter(
    (category) => !EXCLUDEDCATEGORIES.includes(category.name),
  );
  return (
    <>
      <Card variant="outlined" sx={{ border: "none", height: "360px" }}>
        <CardContent
          sx={{
            px: 1.5,
            py: 0,
            "&:last-child": {
              paddingBottom: 0,
            },
          }}
        >
          <a
            href={`/post/${filteredCategory[0]?.slug}/${news?.slug}/${news?.id}`}
          >
            <Box
              sx={{
                position: "relative",
                overflow: "hidden",
                height: "200px",
                width: "100%",
                borderRadius: "10px",
                border: "1.5px solid #eeeeee",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "& img": {
                  transition: "transform 0.3s ease",
                },
                "&:hover img": {
                  transform: "scale(1.1)",
                },
              }}
            >
              <Image
                unoptimized
                src={
                  news?.featured_image === null
                    ? "/images/fallbackTwo.png"
                    : news?.featured_image
                }
                layout="fill"
                objectFit="cover"
                objectPosition="center"
                alt={news?.title}
                title={news?.title}
              />
            </Box>
          </a>

          {/* Post Detials */}
          <PostDeetsOne item={news} />

          {/* Post Title */}
          <TypographyTwo item={news} />

          {/* Post Subheading */}
          <SubheadingTwo item={news} />
        </CardContent>
      </Card>
    </>
  );
};
