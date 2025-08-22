import * as React from "react";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";

export default function ComboBox() {
  const handleMovieChange = (event, newValue) => {
    // Log the selected movie name
    console.log("Selected Movie:", newValue);
  };

  return (
    <Autocomplete
      disablePortal
      options={southIndianMovies}
      sx={{ width: 300 }}
      onChange={handleMovieChange} // Event handler for when the movie is selected
      renderInput={(params) => <TextField {...params} label="Movie" />}
    />
  );
}

const southIndianMovies = [
  // Tamil Movies
  "Baahubali: The Beginning",
  "Baahubali: The Conclusion",
  "Enthiran",
  "Vikram",
  "Jailer",
  "Leo",
  "Ponniyin Selvan: I",
  "Ponniyin Selvan: II",
  "Amaran",
  "Vettaiyan",

  // Telugu Movies
  "RRR",
  "Pushpa: The Rise",
  "Pushpa: The Rule",
  "Kantara",
  "Sye Raa Narasimha Reddy",
  "Ala Vaikunthapurramuloo",
  "Sarileru Neekevvaru",
  "Waltair Veerayya",

  // Malayalam Movies
  "Kumbalangi Nights",
  "Drishyam",
  "Drishyam 2",
  "Premam",
  "Bangalore Days",
  "Virus",
  "The Great Indian Kitchen",
  "Jallikattu",
  "Uyare",
  "Kaly",

  // Kannada Movies
  "KGF: Chapter 1",
  "KGF: Chapter 2",
  "Kantara",
  "Lucia",
  "Ugramm",
  "RangiTaranga",
  "Thithi",
  "Bell Bottom",
  "Avane Srimannarayana",
  "Gantumoote",
];
