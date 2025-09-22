import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/sideBar/logoIcon.png";
import dashboardIcon from "../../assets/sideBar/dashboardIcon.png";
import activityIcon from "../../assets/sideBar/activityIcon.png";
import mileStonesIcon from "../../assets/sideBar/mileStonesIcon.png";
import AddNewTaskModal from "../../components/Tasks/AddNewTaskModal"
import questIcon from "../../assets/sideBar/questIcon.png";
import { FaCirclePlus } from "react-icons/fa6";
import { IoMdArrowDropdown } from "react-icons/io";
import { TbLogout2 } from "react-icons/tb";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: dashboardIcon },
  { name: "Activity", path: "/activity", icon: activityIcon },
  { name: "Milestones", path: "/milestones", icon: mileStonesIcon },
  { name: "Quest", path: "/quest", icon: questIcon },
];

const Sidebar = () => {
   const [isModalOpen, setIsModalOpen] = useState(false);

  const handleModalClose = () => {
    setIsModalOpen(false);
  };

  const handleModalOpen = () => {
    setIsModalOpen(true);
  };
  return (
    <aside className="w-[260px] h-[1024px] bg-[#192026] text-white flex flex-col justify-between p-6 rounded-r-2xl">
      <div>
        <div className="flex items-center gap-3 mb-10">
          <div className="w-[59.69px] h-[61.63px] rounded-full  flex items-center justify-center">
            <img src={logo} alt="logo" />
          </div>
          <span className=" w-[126px] h-[30px] font-poppins font-bold italic text-[20px] leading-[100%] tracking-[0] text-lg text-[#22E194]">
            WIZGRANNY
          </span>
        </div>

        <div className="w-[220px] flex flex-col gap-[10px]">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-[10px] h-[50px] px-4 py-3 rounded-[10px] font-medium transition-colors ${
                  isActive
                    ? "bg-[#22E194] text-black shadow-md"
                    : "text-gray-300 hover:text-white hover:bg-gray-800"
                }`
              }
            >
              <img
                className="w-[22px] h-[22px]"
                src={item.icon}
                alt={item.name}
              />
              <span className="font-poppins text-[16px] leading-none">
                {item.name}
              </span>
            </NavLink>
          ))}
        </div>

        <div className="mt-95">
          <button
             onClick={handleModalOpen}
            className="relative cursor-pointer flex flex-col justify-center items-center"
          >
            <div className="bg-[#22E194] font-Poppins text-lg w-[206px] h-[50px] flex items-center text-black shadow-[0px_5px_4px_0px_#F1F1F147] justify-center rounded-[10px]">
              Add New Task
            </div>
            <div className="absolute text-[#22E194] top-[27px] text-6xl">
              <IoMdArrowDropdown />
            </div>
          </button>
          <div className="flex items-center justify-center mt-4 text-[#22E194] text-5xl">
            <FaCirclePlus />
          </div>
        </div>

       {/* Show Modal */}
      {isModalOpen && <AddNewTaskModal onClose={handleModalClose} />}
      </div>

      <div className=" cursor-pointer text-gray-400 flex items-center gap-2">
        <button className="text-[30px] font-bold  text-[#868687]">
          <TbLogout2 />
        </button>
        <button className="text-md text-[#C6C6C6] font-Poppins">Logout</button>
      </div>
    </aside>
  );
};

export default Sidebar;
