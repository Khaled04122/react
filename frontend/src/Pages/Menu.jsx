import {
  TableContainer,
  Table,
  TableHead,
  TableRow,
  TableCell,
  TableBody,
  Paper,
  Container,
  Typography,
} from "@mui/material";

import Header from "../components/Layout/Header";

const rows = [
  { name: "Burger", price: 5 },
  { name: "Pizza", price: 7 },
  { name: "Pasta", price: 4 },
  { name: "French Fries", price: 2 },
  { name: "Cola", price: 1 },
];

export default function Menu() {
  return (
    <>
      <Header />

      <Container sx={{ my: 4 }}>
        <Typography variant="h4" sx={{ mb: 3 }}>
          Restaurant Menu
        </Typography>

        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Food</TableCell>
                <TableCell align="right">Price (JD)</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {rows.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{
                    "&:last-child td, &:last-child th": {
                      border: 0,
                    },
                  }}
                >
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>

                  <TableCell align="right">
                    {row.price}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
}