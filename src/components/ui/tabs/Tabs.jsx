import { IoTennisball } from "react-icons/io5";

const Tabs = ({ data = [], activeTab, setActiveTab }) => {
  return (
    <div className="flex overflow-auto xl:bg-[#ccc] bg-theme2">
      {data.map((tab) => (
        <button
          key={tab.value}
          onClick={() => setActiveTab(tab.value)}
          className={`xl:px-4 px-2.5 xl:py-1 py-[5px] whitespace-nowrap transition-all duration-200 uppercase border-r border-black max-xl:flex flex-col items-center justify-center gap-0.5 max-xl:text-[12px] max-xl:font-bold max-xl:text-white ${
            activeTab === tab.value ? "xl:bg-[#0f2462] bg-theme1 text-white" : ""
          }`}
        >
          <IoTennisball className="text-[22px] xl:hidden" />
          {tab.title}
        </button>
      ))}
    </div>
  );
};

export default Tabs;
