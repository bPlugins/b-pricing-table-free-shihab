import PriceTables from "../Common/Theme/PriceTables";



const Theme = (props) => {
    const {attributes} = props;
  
    const { themeStyle} = attributes;
    const theme = themeStyle?.theme;
    switch (theme) {
        case 'default': 
            return <PriceTables {...props} />

        default:
            return <h2>Select a theme</h2>;
    }
}

export default Theme;
