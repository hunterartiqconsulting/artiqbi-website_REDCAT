import { NavLink } from "react-router-dom";

function Dashboard() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* General Content */}
        <NavLink
          to="/admin/content/home"
          className="p-6 border rounded-lg shadow hover:bg-gray-50"
        >
          <h2 className="text-xl font-semibold">Home Page Content</h2>
          <p className="text-gray-600">Manage text/images on the homepage.</p>
        </NavLink>

        <NavLink
          to="/admin/content/about"
          className="p-6 border rounded-lg shadow hover:bg-gray-50"
        >
          <h2 className="text-xl font-semibold">About Page Content</h2>
          <p className="text-gray-600">Manage About Us info.</p>
        </NavLink>

        {/* Contact Messages */}
        <NavLink
          to="/admin/messages"
          className="p-6 border rounded-lg shadow hover:bg-gray-50"
        >
          <h2 className="text-xl font-semibold">Contact Messages</h2>
          <p className="text-gray-600">
            View and manage messages sent via the contact form.
          </p>
        </NavLink>

        {/* Testimonials */}
        <NavLink
          to="/admin/testimonials"
          className="p-6 border rounded-lg shadow hover:bg-gray-50"
        >
          <h2 className="text-xl font-semibold">Testimonials</h2>
          <p className="text-gray-600">View and manage testimonials.</p>
        </NavLink>

        {/* Products + Features Group */}
        <div className="p-6 border rounded-lg shadow bg-gray-50">
          <h2 className="text-xl font-semibold mb-3">Products & Features</h2>
          <p className="text-gray-600 mb-4">
            Manage product pricing cards and feature comparison table.
          </p>
          <div className="space-y-2">
            <NavLink
              to="/admin/content/products"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Products Page Content
            </NavLink>
            <NavLink
              to="/admin/content/features"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Feature Table
            </NavLink>
          </div>
        </div>

        {/* Foundation Plan Group */}
        <div className="p-6 border rounded-lg shadow bg-gray-50">
          <h2 className="text-xl font-semibold mb-3">Foundation Plan</h2>
          <p className="text-gray-600 mb-4">
            Manage text and report pages for the Foundation plan.
          </p>
          <div className="space-y-2">
            <NavLink
              to="/admin/content/foundation"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              General Content
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/foundation-report"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Report Pages
            </NavLink>
          </div>
        </div>

        {/* Insight Plan Group */}
        <div className="p-6 border rounded-lg shadow bg-gray-50">
          <h2 className="text-xl font-semibold mb-3">Insight Plan</h2>
          <p className="text-gray-600 mb-4">
            Manage text and report pages for the Insight plan.
          </p>
          <div className="space-y-2">
            <NavLink
              to="/admin/content/insight"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              General Content
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/insight-ops"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Ops Pages
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/insight-dailyemail"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Daily Email Pages
            </NavLink>
          </div>
        </div>

        {/* Intelligence Plan Group */}
        <div className="p-6 border rounded-lg shadow bg-gray-50">
          <h2 className="text-xl font-semibold mb-3">Intelligence Plan</h2>
          <p className="text-gray-600 mb-4">
            Manage text and report pages for the Intelligence plan.
          </p>
          <div className="space-y-2">
            <NavLink
              to="/admin/content/intelligence"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              General Content
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/intelligence-email"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Email Pages
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/intelligence-ops"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
                Ops Pages
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/intelligence-SED"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Sales Pages
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/intelligence-SED"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              SED Pages
            </NavLink>
            <NavLink
              to="/admin/content/reportpages/intelligence-products"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Product Pages
            </NavLink>
              <NavLink
              to="/admin/content/reportpages/intelligence-labour"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Labour Pages

            </NavLink>
            
            <NavLink
              to="/admin/content/reportpages/intelligence-loyalty"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Loyalty Pages
            </NavLink>
               <NavLink
              to="/admin/content/reportpages/intelligence-today"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Today Pages
            </NavLink>
               <NavLink
              to="/admin/content/reportpages/intelligence-finance"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Finance Pages
            </NavLink>
             <NavLink
              to="/admin/content/reportpages/intelligence-inventory"
              className="block px-4 py-2 rounded bg-white border hover:bg-gray-100"
            >
              Inventory Pages
            </NavLink>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
