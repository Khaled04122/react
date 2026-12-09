import { AppBar, Box, Container, Toolbar, Typography } from "@mui/material";

export default function Home() {
  return (
    <>
      <Container
        sx={{
          backgroundColor: "GrayText",
          height: "40vh",
          width: "500px",
          my: 4,
        }}
      ></Container>

      <Container
        sx={{
          backgroundColor: "pink",
          height: "40vh",
          width: "500px",
          my: 4,
        }}
      ></Container>

      <Box
        sx={{
          backgroundColor: "blue",
          height: "40vh",
          width: "500px",
        }}
      ></Box>

      <Box
        sx={{
          backgroundColor: "pink",
          height: "40vh",
          width: "500px",
        }}
      ></Box>
    </>
  );
}

/*
Typography => h1, h2, h3, h4, h5, h6, body1, body2, caption
Container => padding, margin
Box => no padding, and no margin
AppBar, Toolbar => navbar
*/