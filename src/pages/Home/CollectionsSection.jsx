// src/components/Home/CollectionSection.jsx

import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import CollectionsOutlinedIcon from "@mui/icons-material/CollectionsOutlined";

export const CollectionSection = ({ data = [] }) => {
  const theme = useTheme();

  const collectionTheme = theme.custom?.collections ?? {};

  const collections =
    data.length > 0
      ? data
      : Array.from({ length: 4 }, (_, index) => ({
          id: `placeholder-${index}`,
          name: "Coming Soon",
          description: "New collection arriving soon.",
          image: null,
          isPlaceholder: true,
        }));

  return (
    <Box
      component="section"
      sx={{
        py: {
          xs: 5,
          md: 8,
        },
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={3}>
          {collections.map((collection) => (
            <Grid
              key={collection.id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
              }}
            >
              <Card
                elevation={collectionTheme.cardElevation ?? 0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",

                  borderRadius:
                    collectionTheme.cardRadius ?? theme.shape.borderRadius * 2,

                  overflow: "hidden",

                  border: "1px solid",

                  borderColor: "divider",

                  transition: theme.transitions.create(
                    ["transform", "box-shadow"],
                    {
                      duration: theme.transitions.duration.short,
                    },
                  ),

                  "&:hover": {
                    transform: "translateY(-8px)",

                    boxShadow: collectionTheme.hoverShadow ?? theme.shadows[8],
                  },

                  "&:hover .collection-image": {
                    transform: "scale(1.06)",
                  },
                }}
              >
                {collection.image ? (
                  <CardMedia
                    component="img"
                    image={collection.image}
                    alt={collection.name}
                    className="collection-image"
                    sx={{
                      height: 240,

                      objectFit: "cover",

                      transition: theme.transitions.create("transform", {
                        duration: 500,
                      }),
                    }}
                  />
                ) : (
                  <Box
                    className="collection-image"
                    sx={{
                      height: 240,

                      display: "flex",

                      alignItems: "center",

                      justifyContent: "center",

                      bgcolor: "grey.100",

                      transition: theme.transitions.create("transform", {
                        duration: 500,
                      }),
                    }}
                  >
                    <CollectionsOutlinedIcon
                      sx={{
                        fontSize: 80,
                        color: "text.disabled",
                      }}
                    />
                  </Box>
                )}

                <CardContent
                  sx={{
                    flexGrow: 1,

                    display: "flex",

                    flexDirection: "column",
                  }}
                >
                  <Typography variant="h6" fontWeight={700} gutterBottom>
                    {collection.name}
                  </Typography>

                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      flexGrow: 1,
                      mb: 3,
                    }}
                  >
                    {collection.description}
                  </Typography>

                  <Button
                    fullWidth
                    variant="contained"
                    disabled={collection.isPlaceholder}
                  >
                    {collection.isPlaceholder
                      ? "Coming Soon"
                      : "Shop Collection"}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
