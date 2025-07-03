import React from "react";
import AnalyticsDetails from "./analytics";
import UpcomingEventCard from "../../_components/upcomingEventCard";
import UserBarCharts from "../../_components/charts/userBarChart";
import UserAreaChart from "../../_components/charts/userAreaChart";
import FeedbackAnalytics from "../../_components/charts/feedbackAnalytics";
import EventAnalytics from "../../_components/charts/eventAnalytics";
import FeedbackStatCards from "../../_components/feedbackStatCards";

const Analytics = () => {
  return (
    <div className="w-full flex flex-col items-center overflow-auto py-10 gap-10">
      <div className="grid grid-cols-4 w-[95%] gap-10">
        <AnalyticsDetails/>
      </div>
      <div className="w-[95%] rounded-xl flex justify-between gap-4 text-white font-bold ">
        <UserBarCharts/>
        <UserAreaChart/>
        <UpcomingEventCard/>
      </div>
      <div className="w-[95%] rounded-xl flex justify-between gap-4 text-white font-bold">
        <div className="w-[35%]">
          <EventAnalytics/>
        </div>
        <div className="w-[35%]">
          <FeedbackAnalytics/>
        </div>
        <div className="w-[30%]">
          <FeedbackStatCards/>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
