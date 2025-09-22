import { createContext, useContext, useState } from "react";
import dropDownAvatar from "../assets/navbar/dropDownAvatar.png";
import cleaning from "../assets/TaskSummaryIcon/cleaning.png";
import book from "../assets/TaskSummaryIcon/book.png";

export const employeesDataAPi = [
  {
    id: 1,
    name: "Emma",
    email: "emma@wiz.com",
    avatar: dropDownAvatar,
    progress: 65,
    tasks: [
      {
        id: 1,
        title: "Clean Up",
        description: "Clean up your room and the house",
        date: "2025-09-19",
        time: "10:25 AM",
        status: "in-progress",
        progress: 80,
        icon: cleaning,
      },
      {
        id: 2,
        title: "Book Reading",
        description: "Read the book completely with focus",
        date: "2025-09-19",
        time: "10:25 AM",
        status: "in-progress",
        progress: 50,
        icon: book,
      },
      {
        id: 3,
        title: "Eat Lunch",
        description: "Take your lunch from the refrigerator",
        date: "2025-09-19",
        time: "10:25 AM",
        status: "completed",
        progress: 100,
        icon: cleaning,
      },
      {
        id: 4,
        title: "Bag Check",
        description: "Check your bag to confirm all the books",
        date: "2025-09-19",
        time: "10:25 AM",
        status: "completed",
        progress: 100,
        icon: book,
      },
    ],
    taskCounts: {
      inProgress: 1,
      completed: 0,
      assigned: 0,
    },
    taskPercentages: {
      assigned: 100,
      inProgress: 55,
      completed: 45,
    },
    categoriesProgress: {
      socialEmotional: 35,
      socialStudies: 25,
      science: 25,
      physical: 25,
      creativeArt: 35,
      language: 25,
      mathReasoning: 25,
    },
    categories: {
      socialEmotional: "socialEmotional",
      socialStudies: "socialStudies",
      science: "science",
      physical: "physical",
      creativeArt: "creativeArt",
      language: "language",
      mathReasoning: "mathReasoning",
    },
  },
];

const EmployeesContext = createContext();

export const EmployeesProvider = ({ children }) => {
  const [employeesData, setEmployeesData] = useState(employeesDataAPi);

  return (
    <EmployeesContext.Provider value={{ employeesData, setEmployeesData }}>
      {children}
    </EmployeesContext.Provider>
  );
};

export const useEmployees = () => useContext(EmployeesContext);
