import { useEffect, useState, useMemo } from 'react';


const ToggleButton = ({ attributes, setAttributes, setFront, RichTextEl,premiumProps,isBackend }) => {

  const { cycles } = attributes;

  const activeClass = 'active-plan';
  const inactiveClass = 'inactive-plan';

  const enabledCycles = useMemo(() => cycles.filter(c => c?.isEnabled), [cycles]);

  //Always keep only one isDefault inside enabled
  useEffect(() => {
    const enabled = cycles.filter(c => c?.isEnabled);
    const defaults = enabled.filter(c => c?.isDefault);

    if (enabled.length === 0) return;

    if (defaults.length !== 1) {
      const updatedCycles = cycles.map(cycle => ({
        ...cycle,
        isDefault: cycle.cycle === enabled[0].cycle,
      }));
      setAttributes({ cycles: updatedCycles });
    }
  }, [cycles]);

  // Editor toggle click (backend)
  const handleToggle = (newPlan) => {
    const updatedCycles = cycles.map(cycle => ({
      ...cycle,
      isDefault: cycle.cycle === newPlan,
    }));
    setAttributes({ cycles: updatedCycles });
  };

  // Frontend state  toggle click
  const [selectedPlanFront, setSelectedPlan] = useState(
    enabledCycles.find(c => c.isDefault)?.cycle || enabledCycles[0]?.cycle || ''
  );

  useEffect(() => {
    const enabled = cycles.filter(c => c?.isEnabled);
    if (enabled.length === 0) return;
    const defaultCycle = enabled.find(c => c?.isDefault)?.cycle || enabled[0]?.cycle;
    setSelectedPlan(defaultCycle); // local state
    if (setFront) setFront(defaultCycle); // parent state

  }, [cycles,setFront]);

  const handleToggleFront = (newPlan) => {
    setSelectedPlan(newPlan);
    if (setFront) {
    setFront(newPlan); // parent state
  }
  };

  return (
    <>
      <div className="bptbPricing-cycles">
        {enabledCycles?.length > 1 && (
          <div className="toggle-container">
            {enabledCycles.map((cycle,index) => (
              <div
                key={cycle?.cycle}
                className={`toggle-button ${
                  isBackend
                    ? cycle?.isDefault
                      ? activeClass
                      : inactiveClass
                    : selectedPlanFront === cycle?.cycle
                    ? activeClass
                    : inactiveClass
                }`}
                onClick={() =>
                  isBackend
                    ? handleToggle(cycle?.cycle)
                    : handleToggleFront(cycle?.cycle)
                }
              >
                {/* {cycle?.label} */}

                <RichTextEl
                  tagName="span"
                  value={cycle?.label}
                  placeholder="Enter label"
                  onChange={(newLabel) => {
                    const updatedCycles = [...enabledCycles];
                    updatedCycles[index] = { ...cycle, label: newLabel };
                    setAttributes({ cycles: updatedCycles });
                  }}
                  allowedFormats={["core/bold", "core/italic"]}
                  premiumProps={premiumProps}
                  isPro={true}
                />

                {cycle?.hasDiscount && (
                  // <span className="discount">{cycle?.discountText}</span>
                <RichTextEl
                  tagName="span"
                  className="discount"
                  value={cycle?.discountText}
                  placeholder="Enter Discount"
                  onChange={(newLabel) => {
                    const updatedCycles = [...enabledCycles];
                    updatedCycles[index] = { ...cycle, discountText: newLabel };
                    setAttributes({ cycles: updatedCycles });
                  }}
                  allowedFormats={["core/bold", "core/italic"]}
                  premiumProps={premiumProps}
                  isPro={true}
                />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default ToggleButton;


