import Sidebar from "../components/Layout/Sidebar";
import Navbar from "../components/Layout/Navbar";
import CalendarHeader from "../components/Layout/CalendarHeader";
import Progress from "../components/Dashboard/Progress";

const Dashboard = () => {
  return (
    <div className="flex h-full w-full bg-[#F7F6FA] ">
      <div className="absolute top-[101px] left-0 right-0 h-px bg-[#868687] z-50"></div>
      <Sidebar />
      <div className="w-full">
        <Navbar />
        <CalendarHeader />
        <div className="mt-[160px]">
          <Progress />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
