// import React, { useState, useEffect } from 'react';
// import { initFundHub, createClub, getClubBalance } from './modules/fundhub';
// import DonationForm from './components/DonationForm';
// import ReactDOM from "react-dom/client";

import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import CreateClubPage from './pages/CreateClubPage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create-club" element={<CreateClubPage />} />
    </Routes>
  );
}

export default App;



// const Home: React.FC = () => {
//   const [hubInitialized, setHubInitialized] = useState(false);
//   const [clubBalance, setClubBalance] = useState(0);

//   useEffect(() => {
//     (async () => {
//       await initFundHub();
//       setHubInitialized(true);
//     })();
//   }, []);

//   const handleCreateClub = async () => {
//     await createClub('Test Club');
//     const balance = await getClubBalance(0);
//     setClubBalance(balance);
//   };


//   return (
//     <div>
//       {hubInitialized ? (
//         <>
//           <button onClick={handleCreateClub}>Create Club</button>
//           <p>Club 0 Balance: {clubBalance} SUI</p>

//           <DonationForm clubIndex={0} />
//         </>
//       ) : (
//         <p>Initializing FundHub...</p>
//       )}
//     </div>
//   );
// };

// export default Home;
