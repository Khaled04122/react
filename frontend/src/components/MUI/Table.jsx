import {
  Container,
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Paper,
  Alert,
  LinearProgress,
  CircularProgress,
} from "@mui/material";

export default function Tables() {
  return (
    <>
      <LinearProgress />
      <CircularProgress />
      <Container>
        <Alert>tihs is table</Alert>
        <TableContainer component={Paper} sx={{ my: 3, p: 3 }}>
          <Table size="large">
            <TableHead>
              <TableRow>
                <TableCell>Number</TableCell>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>sewar</TableCell>
                <TableCell>sewar@gmail.com</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>2</TableCell>
                <TableCell>ahmad</TableCell>
                <TableCell>adhmad@gmail.com</TableCell>
              </TableRow>

              <TableRow>
                <TableCell>3</TableCell>
                <TableCell>osama</TableCell>
                <TableCell>osama@gmail.com</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </Container>
    </>
  );
}