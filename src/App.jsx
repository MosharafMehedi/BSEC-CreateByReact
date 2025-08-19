import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Components/Login";
import Dashboard from "./Components/Dashboard";
import IncomeReport from "./Components/IncomeReport";
import PartialList from "./Components/PartialList";
import FullPayment from "./Components/FullPayment";
import Deposite from "./Components/Deposite";
import Payment from "./Components/Payment";

import Payment2 from "./Components/Payment2";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/income" element={<IncomeReport />} />
        <Route path="/partial" element={<PartialList />} />
        <Route path="/full" element={<FullPayment />} />
        <Route path="/deposit" element={<Deposite />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/payment2" element={<Payment2 />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />{" "}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
