import {
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Container,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

export const RecommendedSection = ({ data = [] }) => {
  const theme = useTheme();

  const productTheme = theme.custom?.products ?? {};

  const products =
    data.length > 0
      ? data
      : Array.from({ length: 4 }, (_, index) => ({
          id: `placeholder-${index}`,
          name: "Coming Soon",
          brand: "",
          image: null,
          price: null,
          isPlaceholder: true,
        }));

  const formatPrice = (price) =>
    typeof price === "number"
      ? new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 0,
        }).format(price)
      : "--";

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
          {products.map((product) => (
            <Grid
              key={product.id}
              size={{
                xs: 12,
                sm: 6,
                md: 4,
                lg: 3,
              }}
            >
              <Card
                elevation={productTheme.cardElevation ?? 0}
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",

                  borderRadius:
                    productTheme.cardRadius ?? theme.shape.borderRadius * 2,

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

                    boxShadow: productTheme.hoverShadow ?? theme.shadows[8],
                  },

                  "&:hover .product-image": {
                    transform: "scale(1.05)",
                  },
                }}
              >
                {product.image ? (
                  <CardMedia
                    component="img"
                    image={product.image}
                    alt={product.name}
                    className="product-image"
                    sx={{
                      height: 260,

                      objectFit: "cover",

                      transition: theme.transitions.create("transform", {
                        duration: 500,
                      }),
                    }}
                  />
                ) : (
                  <Box
                    className="product-image"
                    sx={{
                      height: 260,

                      bgcolor: "grey.100",

                      display: "flex",

                      alignItems: "center",

                      justifyContent: "center",

                      transition: theme.transitions.create("transform", {
                        duration: 500,
                      }),
                    }}
                  >
                    <ImageOutlinedIcon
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
                  <Typography variant="subtitle2" color="text.secondary" noWrap>
                    {product.brand}
                  </Typography>

                  <Typography
                    variant="h6"
                    fontWeight={700}
                    sx={{
                      mt: 0.5,
                    }}
                    noWrap
                  >
                    {product.name}
                  </Typography>

                  <Typography
                    variant="h6"
                    color="primary.main"
                    fontWeight={700}
                    sx={{
                      mt: 2,
                    }}
                  >
                    {formatPrice(product.price)}
                  </Typography>

                  <Box sx={{ flexGrow: 1 }} />

                  <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                      mt: 3,
                    }}
                  >
                    <Button
                      fullWidth
                      variant="outlined"
                      disabled={product.isPlaceholder}
                    >
                      Details
                    </Button>

                    <Button
                      fullWidth
                      variant="contained"
                      disabled={product.isPlaceholder}
                    >
                      {product.isPlaceholder ? "Coming Soon" : "Buy Now"}
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
