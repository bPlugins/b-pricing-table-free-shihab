import {
  HashRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Demos from "../../../../bpl-tools/Admin/Demos";
// The Base components take the product data as a prop: the bundled copy (utils/product-19836.json)
// is used, so the Pricing and Feature Comparison pages make no request to api.bplugins.com.
import PricingBase from "../../../../bpl-tools/Admin/Pricing/Base";
import FeatureCompareBase from "../../../../bpl-tools/Admin/FeatureCompare/Base";

import product from "../utils/product";
import { demoInfo, pricingInfo, compareBanner } from "../utils/data";
import BlocksList from "./BlocksList";
import Layout from "./Layout";
import Welcome from "./Welcome";

const App = (props) => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout {...props} />}>
          <Route index element={<Welcome {...props} />} />

          <Route path="welcome" element={<Welcome {...props} />} />

          <Route path="blocks" element={<BlocksList {...props} />} />

          <Route
            path="demos"
            element={<Demos demoInfo={demoInfo} {...props} />}
          />

          <Route
            path="pricing"
            element={
              <PricingBase
                pricingInfo={pricingInfo}
                options={{}}
                {...props}
                product={product}
              />
            }
          />

          <Route
            path="feature-comparison"
            element={
              <FeatureCompareBase
                plans={["free", "pro"]}
                {...props}
                ctaBanner={compareBanner}
                product={product}
              />
            }
          />

          <Route path="*" element={<Navigate to="/welcome" replace />} />
        </Route>
      </Routes>
    </Router>
  );
};
export default App;
