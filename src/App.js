import logo from './logo.svg';
import './App.css';
import React from 'react';
import Welcome from './Components/welcome';
import Lines from './Components/separatingLine';
import Information from './Components/info';
import Hobbies from './Components/hobbies';
import UniversityName from './Components/university';
function App() {
  return (
    <>
<Welcome/>
<Lines/>
<Information/>
<Lines/>
<Hobbies/>
<Lines/>
<UniversityName/>

</>

  );
}

export default App;
