// src/components/Home/NewsletterSection.jsx

import {
  Box,
  Button,
  Container,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

export default function NewsletterSection({ data }) {
  const theme = useTheme();

  const newsletterTheme = theme.custom?.newsletter ?? {};

  const { title, subtitle, description, buttonText, placeholder } = data || {};

  return (
    <Box
      component="section"
      sx={{
        py: {
          xs: 6,
          md: 8,
        },
        bgcolor: "background.default",
      }}
    >
      <Container maxWidth="md">
        <Paper
          elevation={newsletterTheme.elevation ?? 0}
          sx={{
            p: {
              xs: 4,
              md: 6,
            },

            textAlign: "center",

            borderRadius:
              newsletterTheme.radius ?? theme.shape.borderRadius * 2,

            border: "1px solid",

            borderColor: "divider",

            bgcolor: "background.paper",
          }}
        >
          {title && (
            <Typography variant="h4" fontWeight={700} gutterBottom>
              {title}
            </Typography>
          )}

          {subtitle && (
            <Typography
              variant="h6"
              color="text.secondary"
              sx={{
                mb: 2,

                maxWidth: 720,

                mx: "auto",

                fontWeight: 400,
              }}
            >
              {subtitle}
            </Typography>
          )}

          {description && (
            <Typography
              variant="body1"
              color="text.secondary"
              sx={{
                mb: 5,

                maxWidth: 640,

                mx: "auto",
              }}
            >
              {description}
            </Typography>
          )}

          <Stack
            direction={{
              xs: "column",
              md: "row",
            }}
            spacing={0}
            sx={{
              maxWidth: 700,

              mx: "auto",

              overflow: "hidden",

              borderRadius: 999,

              border: "1px solid",

              borderColor: "divider",

              bgcolor: "background.default",
            }}
          >
            <TextField
              fullWidth
              variant="standard"
              placeholder={placeholder || "Enter your email"}
              InputProps={{
                disableUnderline: true,
              }}
              sx={{
                px: 3,

                "& .MuiInputBase-root": {
                  height: 58,
                },

                "& input": {
                  py: 0,
                },
              }}
            />

            <Button
              variant={newsletterTheme.buttonVariant ?? "contained"}
              sx={{
                minWidth: {
                  xs: "100%",
                  md: 180,
                },

                height: 58,

                px: 5,

                borderRadius: 0,

                flexShrink: 0,
              }}
            >
              {buttonText || "Subscribe"}
            </Button>
          </Stack>
        </Paper>
      </Container>
    </Box>
  );
}
