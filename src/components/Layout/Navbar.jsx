import React, { useEffect, useRef, useState } from "react";
import dropDownAvatar from "../../assets/navbar/dropDownAvatar.png";
import dropDownArrow from "../../assets/navbar/dropDownArrow.png";
import alertIcon from "../../assets/navbar/alertIcon.png";
import adminAvatar from "../../assets/navbar/adminAvatar.png";
import { useEmployees } from "../../fakeUserData/fakeApi";

const Navbar = () => {
  const { employeesData } = useEmployees();
  const [open, setOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(employeesData[0]);

  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <header className="flex items-center - justify-between bg-[#F7F6FA]  px-4 py-4">
      <div className="relative w-[220px]" ref={dropdownRef}>
        <div
          className="flex items-center justify-between bg-[#F7F6FA] border rounded-full px-4 py-2 shadow-sm cursor-pointer"
          onClick={() => setOpen(!open)}
        >
          <div className="flex items-center gap-3">
            <img
              src={dropDownAvatar}
              alt="avatarIcon"
              className="w-8 h-8 rounded-full object-cover"
            />
            <span className="font-medium text-gray-800">
              {selectedUser?.name}
            </span>
          </div>
          <img
            src={dropDownArrow}
            alt="arrow"
            className={`w-4 h-4 transition-transform ${
              open ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>

        {/* Dropdown Menu */}
        {open && (
          <div className="absolute top-full mt-2 w-full bg-white shadow-lg rounded-lg border z-50">
            {employeesData.map((user) => (
              <div
                key={user.id}
                className={`px-4 py-2 cursor-pointer hover:bg-gray-100 rounded-md ${
                  selectedUser.id === user.id ? "bg-gray-50 font-semibold" : ""
                }`}
                onClick={() => {
                  setSelectedUser(user);
                  setOpen(false);
                }}
              >
                {user.name}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className=" flex w-[50px] h-[50px]  top-[25.89px]  left-[1038.32px] rounded-[25px] border p-[10px] gap-[10px] ml-100">
        <img src={alertIcon} alt="alerts" className="w-[31px]  h-[31px]" />
        <span className="absolute  -top-1 -right-1  block w-2 h-2  rounded-full"></span>
      </div>
      <div className="w-[60.29px]  h-px border border-[#868687] rotate-[-90deg] absolute top-[46px] left-[942px]"></div>
      <div className="flex items-center w-[278px] h-[53px] gap-1 bg-[#F7F6FA]  rounded-full px-4 py-2 ">
        <div className="relative w-[50px] h-[50px]">
          <img
            src={adminAvatar}
            alt="admin"
            className="w-[50px] h-[50px] rounded-full"
          />
          <span className="absolute top-0 right-0 block w-3 h-3 bg-green-500 border-2 border-white rounded-full"></span>
        </div>
        <div className="w-[222px] h-[53px]">
          <div className="font-semibold text-gray-800">Robert</div>
          <div className="text-xs text-gray-500">
            Updated: 25 Oct, 2024 - 6:30 PM
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
