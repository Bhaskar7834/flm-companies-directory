import { TextField, MenuItem, Box } from "@mui/material";
import { useState } from "react";

function Filters({ companies, setFilteredCompanies }) {
  const [search, setSearch] = useState("");
  const [location, setLocation] = useState("");

  const filterCompanies = (searchValue, locationValue) => {
    let result = companies;

    if (searchValue) {
      result = result.filter((company) =>
        company.name.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    if (locationValue) {
      result = result.filter(
        (company) => company.location === locationValue
      );
    }

    setFilteredCompanies(result);
  };

  return (
    <Box display="flex" gap={2} marginBottom={2}>
      <TextField
        label="Search by name"
        value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          filterCompanies(e.target.value, location);
        }}
      />

      <TextField
        select
        label="Location"
        value={location}
        onChange={(e) => {
          setLocation(e.target.value);
          filterCompanies(search, e.target.value);
        }}
        style={{ minWidth: 150 }}
      >
        <MenuItem value="">All</MenuItem>
        {[...new Set(companies.map((c) => c.location))].map((loc) => (
          <MenuItem key={loc} value={loc}>
            {loc}
          </MenuItem>
        ))}
      </TextField>
    </Box>
  );
}

export default Filters;
