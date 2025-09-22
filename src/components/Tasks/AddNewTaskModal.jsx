import React, { useState } from "react";
import { IoClose } from "react-icons/io5";
import { useEmployees } from "../../fakeUserData/fakeApi";

const AddNewTaskModal = ({ onClose }) => {
  // Example addNewTaskModal data (isko API se bhi laa sakte tha ma)
  const [repeatDays, setRepeatDays] = useState({
    sat: false,
    sun: false,
    mon: false,
    tue: false,
    wed: false,
    thu: false,
    fri: false,
  });

  const handleRepeatDay = (day) => {
    setRepeatDays((prev) => ({ ...prev, [day]: !prev[day] }));
  };

  const { employeesData } = useEmployees();

  // agar data empty ho to safe fallback
  const categories = employeesData[0]?.categories || {};
  const employees = employeesData || [];

  return (
    <div className="fixed inset-0 bg-[#1F1F1FDE] flex justify-center items-center z-50">
      <div className="bg-white text-black w-[500px] h-[540px] rounded-3xl p-6 relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-600 text-2xl cursor-pointer"
        >
          <IoClose />
        </button>
        <h2 className="text-xl text-black font-semibold mb-4">Add New Task</h2>

        {/* Form Fields */}
        <div className="flex flex-col gap-1">
          {/* Task Name */}
          <div>Task Name</div>
          <input
            type="text"
            className="p-2 border focus:outline-none border-gray-300 rounded-md"
            placeholder="Name of the task?"
          />

          {/* Task Category */}
          <div>Task Category</div>
          <select className="p-2 border focus:outline-none border-gray-300 rounded-md">
            <option className="p-2 border  border-gray-300 rounded-md focus:outline-none focus:ring-0  focus:border-gray-300 appearance-none">
              Select Category
            </option>
            {Object.keys(categories).map((key) => (
              <option
                className="focus:outline-none focus:ring-0  focus:border-gray-300 appearance-none"
                key={key}
                value={key}
              >
                {categories[key]}
              </option>
            ))}
          </select>

          {/* Assign To */}
          <div>Assign To</div>
          <select className="p-2 border focus:outline-none border-gray-300 rounded-md">
            <option>Select Person</option>
            {employees.map((emp) => (
              <option key={emp.id} value={emp.name}>
                {emp.name}
              </option>
            ))}
          </select>

          {/* Task Description */}
          <div>Task Description</div>
          <textarea
            className="p-2 border focus:outline-none border-gray-300 rounded-md"
            placeholder="Add Notes"
          ></textarea>

          {/* Repeat on days */}
          <div>Repeat</div>
          <div className="flex justify-between gap-2 mt-4">
            {["sat", "sun", "mon", "tue", "wed", "thu", "fri"].map((day) => (
              <button
                key={day}
                onClick={() => handleRepeatDay(day)}
                className={`${
                  repeatDays[day] ? "bg-[#22E194]" : "bg-gray-200"
                } px-3 py-1 rounded-lg text-sm`}
              >
                {day.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Continue Button */}
          <button
            className="mt-4 w-full py-2 bg-[#22E194] text-white rounded-lg"
            onClick={onClose}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddNewTaskModal;
