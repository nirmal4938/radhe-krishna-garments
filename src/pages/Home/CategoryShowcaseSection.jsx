// src/components/Home/CategoryShowcaseSection.jsx

import { Box, Button, Container, Stack } from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1600&q=80";

export default function CategoryShowcaseSection({ data }) {
  const theme = useTheme();

  const showcaseTheme = theme.custom?.showcase ?? {};

  const {
    title,
    subtitle,
    banner,
    primaryCTA,
    secondaryCTA,
    categories = [],
  } = data || {};

  const bannerImage = banner?.image || showcaseTheme.image || FALLBACK_IMAGE;

  const bannerAlt = banner?.alt || title || "Category Showcase";

  const showOverlay = banner?.overlay ?? true;

  const overlayOpacity = banner?.overlayOpacity ?? 0.45;

  return (
    <Box
      component="section"
      sx={{
        py: {
          xs: 3,
          md: 5,
        },
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="xl">
        <Box
          sx={{
            position: "relative",
            overflow: "hidden",

            borderRadius:
              showcaseTheme.imageRadius ?? theme.shape.borderRadius * 2,

            boxShadow: showcaseTheme.imageElevation ?? theme.shadows[3],
          }}
        >
          <Box
            component="img"
            src={bannerImage}
            alt={bannerAlt}
            sx={{
              width: "100%",

              height: {
                xs: 340,
                sm: 420,
                md: 520,
                lg: 720,
              },

              objectFit: "cover",

              objectPosition: "center",

              display: "block",

              bgcolor: "background.paper",
            }}
          />

          {showOverlay && (
            <Box
              sx={{
                position: "absolute",
                inset: 0,

                background: `linear-gradient(
                  to top,
                  ${alpha("#000", overlayOpacity)},
                  rgba(0,0,0,.08)
                )`,
              }}
            />
          )}

          <Stack
            spacing={3}
            alignItems="center"
            sx={{
              position: "absolute",

              left: "50%",
              top: "50%",

              transform: "translate(-50%, -50%)",

              width: {
                xs: "90%",
                md: "70%",
              },

              textAlign: "center",

              color: "#fff",

              zIndex: 2,
            }}
          >
            {title && (
              <Box
                component="h2"
                sx={{
                  m: 0,

                  fontSize: {
                    xs: "2rem",
                    md: "3rem",
                  },

                  fontWeight: 800,

                  lineHeight: 1.1,
                }}
              >
                {title}
              </Box>
            )}

            {subtitle && (
              <Box
                component="p"
                sx={{
                  m: 0,

                  maxWidth: 720,

                  fontSize: {
                    xs: "1rem",
                    md: "1.15rem",
                  },

                  opacity: 0.92,
                }}
              >
                {subtitle}
              </Box>
            )}

            <Stack
              direction={{
                xs: "column",
                sm: "row",
              }}
              spacing={2}
            >
              {secondaryCTA && (
                <Button
                  href={secondaryCTA.link}
                  variant={showcaseTheme.secondaryButtonVariant ?? "outlined"}
                  color="inherit"
                  sx={{
                    color: "#fff",

                    borderColor: "rgba(255,255,255,.7)",

                    bgcolor: "rgba(255,255,255,.08)",

                    backdropFilter: "blur(8px)",

                    px: 4,

                    "&:hover": {
                      bgcolor: "rgba(255,255,255,.16)",
                    },
                  }}
                >
                  {secondaryCTA.text}
                </Button>
              )}

              {primaryCTA && (
                <Button
                  href={primaryCTA.link}
                  variant={showcaseTheme.primaryButtonVariant ?? "contained"}
                  sx={{
                    px: 4,
                  }}
                >
                  {primaryCTA.text}
                </Button>
              )}
            </Stack>
          </Stack>
        </Box>
      </Container>
    </Box>
  );
}
