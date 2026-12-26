import { __ } from "@wordpress/i18n";
import { Outlet, Link, useLocation } from "react-router-dom";

import Header from "../../../../bpl-tools/Admin/Header/Base";
import Button from "../../../../bpl-tools/Components/Button/Button";

const navigation = [
  { name: __("Welcome", "b-pricing-table"), href: "/welcome" },
  { name: __("Blocks", "b-pricing-table"), href: "/blocks" },
  { name: __("Demos", "b-pricing-table"), href: "/demos" },
  { name: __("Pricing", "b-pricing-table"), href: "/pricing" },
  { name: __("Feature Comparison", "b-pricing-table"), href: "/feature-comparison" },
];

const Layout = (props) => {

  const location = useLocation();

  return (
    <div className="bPlDashboard bPlDashboardV4">
      <Header {...props} buttons={<Button className="upgrade" href="#pricing">{__("Upgrade Pro", "b-pricing-table")}</Button>}>
        <nav className="bPlDashboardNav">
          {navigation
             // Hide link for premium users
            ?.map((item, index) => (
              <Link
                key={index}
                to={item.href}
                className={`navLink ${
                  location.pathname === item.href ? "active" : ""
                }`}
              >
                {item.name}
              </Link>
            ))}
        </nav>
      </Header>

      <main className="bPlDashboardMain">
        <Outlet />
      </main>
    </div>
  );
};
export default Layout;
