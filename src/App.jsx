import Header from "./Components/Header/Header.jsx";
import Results from "./Components/Results/Results.jsx";
import UserInput from "./Components/UserInput/UserInput.jsx";

import { useState } from "react";


function App() {
  const [userInput, setUserInput] = useState({
        initialInvestment: 10000,
        annualInvestment: 1200,
        expectedReturn: 10,
        duration: 10,
    });

  const inputIsValid = userInput.duration >= 1;

  function handleChangeonInput(inputIdentifier, newValue) {
      setUserInput((prevInput) => {
          return {
              ...prevInput,
              [inputIdentifier] : +newValue
          }
      })
  }

  return (
    <>
      <Header />
      <UserInput userInput={userInput} onChange={handleChangeonInput} />

      {!inputIsValid && <p className="center">Duration cannot be 0 or Negative.</p>}
      {inputIsValid && <Results userInput={userInput}/>}
    </>
  )
}

export default App;
