import {
  Box,
  AppBar,
  Toolbar,
  Typography,
  Button,
} from "@mui/material";

export default function Header() {
  return (
    <>
     <AppBar
  position="fixed"
  sx={{
    bgcolor: "#29211d",
    width: "100%",
    top: 0,
    left: 0,
  }}
>
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            p: 2,
          }}
        >
          <Typography variant="h4" sx={{ color: "#e5b477" }}>
            Restaurant
          </Typography>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button href="/" sx={{ color: "white" }}>
              Home
            </Button>

            <Button href="/products" sx={{ color: "white" }}>
              Products
            </Button>

            <Button href="/menu" sx={{ color: "white" }}>
              Menu
            </Button>

            <Button href="/contact-us" sx={{ color: "white" }}>
              Contact
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
    </>
  );
}