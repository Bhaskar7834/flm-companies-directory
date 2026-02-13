import { useEffect, useState } from "react";
import { Container, Typography, CircularProgress } from "@mui/material";
import companiesData from "./data/companies.json";
import Filters from "./components/Filters";
import CompanyTable from "./components/CompanyTable";

function App() {
  const [companies, setCompanies] = useState([]);
  const [filteredCompanies, setFilteredCompanies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setCompanies(companiesData);
      setFilteredCompanies(companiesData);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <Container sx={{ marginTop: 4 }}>
      <Typography variant="h4" gutterBottom>
        Companies Directory
      </Typography>

      <Filters
        companies={companies}
        setFilteredCompanies={setFilteredCompanies}
      />

      {loading ? (
        <CircularProgress />
      ) : (
        <CompanyTable companies={filteredCompanies} />
      )}
    </Container>
  );
}

export default App;
