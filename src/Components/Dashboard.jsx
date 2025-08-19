import React, { useState } from "react";
import Layout from "../Layout/Layout";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import timeGridPlugin from "@fullcalendar/timegrid";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";
import { Calendar } from "lucide-react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip as ChartTooltip,
  Legend as ChartLegend,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import "../styles/calendar.css";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  ChartTooltip,
  ChartLegend
);

const Dashboard = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const pieData = [
    { name: "Total Case", value: 35 },
    { name: "Disposed Case", value: 40 },
    { name: "Appeal", value: 25 },
  ];

  const COLORS = ["#00A651", "#C62828", "#448AFF"];

  const MonthWiseCasesChart = () => {
    const data = {
      labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"],
      datasets: [
        {
          label: "Cases",
          data: [1, 0, 1, 3, 1, 8, 0, 7],
          backgroundColor: [
            "#2196F3",
            "#B0BEC5",
            "#00E676",
            "#FF5722",
            "#607D8B",
            "#B0BEC5",
            "#B0BEC5",
            "#444749ff",
          ],
          borderRadius: 4,
        },
      ],
    };

    const options = {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: "Month wise cases",
          align: "start",
          font: { size: 16 },
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { stepSize: 1 },
          title: { display: true, text: "Number of Cases" },
        },
      },
    };

    return <Bar data={data} options={options} />;
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        <div className="flex items-center bg-white border rounded-lg shadow-md overflow-hidden h-28">
          <div className="bg-cyan-600 p-4 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-20 h-20 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z" />
            </svg>
          </div>

          <div className="flex flex-col flex-1 px-4 py-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Case</span>
              <span className="font-semibold text-black">234</span>
            </div>
            <div className="border-t my-1 text-black"></div>
            <div className="flex justify-between">
              <span className="text-gray-600">Disposed Case</span>
              <span className="font-semibold text-black">16</span>
            </div>
          </div>
        </div>

        <div className="flex items-center bg-white border rounded-lg shadow-md overflow-hidden h-28">
          <div className="bg-green-700 p-4 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-20 h-20 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2L1 9l1.5 1.5L5 10v10h14V10l2.5.5L23 9 12 2z" />
            </svg>
          </div>

          <div className="flex flex-col flex-1 px-4 py-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Appeal/Revision</span>
              <span className="font-semibold text-black">35</span>
            </div>
            <div className="border-t my-1 text-black"></div>
            <div className="flex justify-between">
              <span className="text-gray-600">Review</span>
              <span className="font-semibold text-black">325</span>
            </div>
          </div>
        </div>

        <div className="flex items-center bg-white border rounded-lg shadow-md overflow-hidden h-28">
          <div className="bg-blue-500 p-4 flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className=" w-20 h-20 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4h16v4H4V4zm0 6h8v4H4v-4zm0 6h16v4H4v-4zM14 10h6m-3-3v6"
              />
            </svg>
          </div>

          <div className="flex flex-col flex-1 px-4 py-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Ongoing Case</span>
              <span className="font-semibold text-black">14</span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-300 w-full h-8 flex items-center px-3 mb-4">
        <h1 className="text-black">Cause List</h1>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden mb-6">
        <FullCalendar
          plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
          initialView="dayGridMonth"
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay",
          }}
          height="auto"
          dateClick={(info) => setSelectedDate(info.dateStr)}
          dayCellClassNames={(arg) =>
            arg.dateStr === selectedDate ? ["selected-day"] : []
          }
          events={[
            { title: "All-day", start: "2025-07-19" },
            {
              title: "Meeting",
              start: "2025-07-21T10:00:00",
              end: "2025-07-21T11:00:00",
            },
          ]}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-lg shadow h-80">
          <MonthWiseCasesChart />
        </div>

        <div className="bg-white p-4 rounded-lg shadow flex flex-col items-center h-80">
          <div className="flex justify-end w-full pr-4">
            <Calendar className="text-blue-500" />
          </div>
          <div className="flex-1 flex items-center justify-center">
            <PieChart width={250} height={270}>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                startAngle={90}
                endAngle={-270}
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend
                layout="horizontal"
                verticalAlign="bottom"
                align="center"
                iconType="circle"
              />
            </PieChart>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
