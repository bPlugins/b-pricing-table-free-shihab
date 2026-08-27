import PricingTable from './PricingTable';
import HorizontalTable from '../Common/Theme/HorizontalTable';
import MinimalTable from '../Common/Theme/MinimalTable';
import DarkPricingTable from '../Common/Theme/DarkPricingTable';
import SwitchablePricingTable from '../Common/Theme/SwitchablePricingTable';
import DarkMinimalistTable from '../Common/Theme/DarkMinimalistTable';

const themeMap = {
    horizontal: HorizontalTable,
    minimal: MinimalTable,
    dark: DarkPricingTable,
    switchable: SwitchablePricingTable,
    'dark-minimalist': DarkMinimalistTable,
};

const premiumThemes = Object.keys(themeMap); //array [] return korbe

const Theme = (props) => {
    const { attributes, isPremium } = props;
    const { themeStyle } = attributes;
    const theme = themeStyle?.theme;

    const SelectedComponent = themeMap[theme] || PricingTable;
    const isProTheme = premiumThemes.includes(theme);  //akne check korteche je premiumThemes aer moddhe and current theme ta ace ki na 

    if (!isPremium && isProTheme) {
        return (
            <div style={{ position: 'relative' }}>
                {/* Blurred content */}
                <div style={{ filter: 'blur(2px)', pointerEvents: 'none' }}>
                    <SelectedComponent {...props} />
                </div>

                {/* Upgrade Button */}
                <div style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    zIndex: 10,
                }}>
                    <button
                        onClick={() => {
                            window.open(
                                '/wp-admin/tools.php?page=b-pricing-table#/pricing',
                                '_blank',
                                'noopener,noreferrer'
                            );
                        }}
                        style={{
                            padding: '12px 7px',
                            fontSize: '16px',
                            fontWeight: 'bold',
                            backgroundColor: '#0ea5e9',
                            color: '#fff',
                            border: 'none',
                            borderRadius: '6px',
                            cursor: 'pointer',
                            zIndex: 20,
                            outline:'none'
                        }}
                    >
                        🔒 Upgrade now to unlock this theme
                    </button>
                </div>
            </div>
        );
    }

    return <SelectedComponent {...props} />;
};

export default Theme;

