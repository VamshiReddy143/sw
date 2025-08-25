import React from "react";
import Dashboard from "./Dashboard/Dashboard";
import Jobs from "./Jobs/Jobs";
import SkillExchange from "./SkillExchange/SkillExchange";
// import Marketplace from "../Marketplace";
// import Chat from "../Chat";
// import Community from "../Community";
// import Wallet from "../Wallet";

const RightSidebar = ({ activeTab }) => {
  return (
    <div className="flex-1 h-screen overflow-y-scroll no-scrollbar">
      {activeTab === "Dashboard" && <Dashboard />}
      {activeTab === "Jobs" && <Jobs />}
      {activeTab === "Skill Exchange" && <SkillExchange />}
    
    </div>
  )
}

export default RightSidebar;
