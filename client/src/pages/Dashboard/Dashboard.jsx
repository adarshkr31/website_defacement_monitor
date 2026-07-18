import Sidebar from "../../features/dashboard/Sidebar";
import Topbar from "../../features/dashboard/Topbar";
import SummaryCards from "../../features/dashboard/SummaryCards";
import WebsiteTable from "../../features/dashboard/WebsiteTable";

function Dashboard() {
  return (
    <div className="d-flex">
      <Sidebar />

      <div className="flex-grow-1">
        <Topbar />

        <div className="container-fluid p-4">
          <SummaryCards />
          <WebsiteTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;