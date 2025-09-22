import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart, ArcElement, Tooltip, Legend } from 'chart.js';
import { useEmployees } from "../../fakeUserData/fakeApi";

Chart.register(ArcElement, Tooltip, Legend);

const ProgressDonutChart = () => {
  const { employeesData } = useEmployees();

  return (
    <div className="flex flex-wrap gap-6 justify-center">
      {employeesData && employeesData.map((employee) => {
        const { taskPercentages = {}, id } = employee;
        const assigned = taskPercentages.assigned || 0;
        const inProgress = taskPercentages.inProgress || 0;
        const completed = taskPercentages.completed || 0;

        const chartData = {
          labels: ['Assigned', 'In Progress', 'Completed'],
          datasets: [
            {
              data: [assigned, inProgress, completed],
              backgroundColor: ['#10B981', '#F59E0B', '#6366F1'],
              borderWidth: 0,
            },
          ],
        };

        return (
          <div key={id} className="w-[260px] h-[260px] relative">
            <Doughnut
              data={chartData}
              options={{
                cutout: '70%',
                plugins: {
                  legend: { display: false },
                },
                responsive: true,
                maintainAspectRatio: false,
              }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
              <p className="text-2xl font-bold">
                {completed}%
              </p>
              <p className="text-sm">Complete</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ProgressDonutChart;
