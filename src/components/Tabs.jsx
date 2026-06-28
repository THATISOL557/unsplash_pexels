import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "../redux/features/searchSlice";

const Tabs = () => {
  const tabs = ["photos", "videos"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  return (
    <>
      <div className="text-white flex gap-10 mt-2 p-3">
        {tabs.map((tab, idx) => {
          return (
            <button
              key={idx}
              onClick={() => {
                dispatch(setActiveTab(tab));
              }}
              className={`${activeTab == tab ? "px-3 py-2 bg-emerald-600 rounded-lg uppercase transition-all duration-400" : "px-3 py-2 bg-gray-600 rounded-lg uppercase transition-all duration-400"}`}
            >
              {tab}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default Tabs;
