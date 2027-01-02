  import { __ } from '@wordpress/i18n';
  import { SpaceControl } from '../../../../../../../../bpl-tools/Components/Deprecated';
  import { PanelBody} from '@wordpress/components';
 
  import ShadowControl from '../../../../../../utils/function';
  import ProCard from '../ProCard';

  // CSS reads these values by their place. An emptied field is saved as its default, or the others would move one place.
  const fillEmpty = (value, defaults) => value && 'object' === typeof value
    ? { ...value, ...Object.fromEntries(Object.entries(defaults).filter(([key]) => ['', undefined].includes(value[key]) && key in value)) }
    : value;
  const SPACE = { vertical: '35px', horizontal: '25px', top: '0px', right: '0px', bottom: '0px', left: '0px' };
  const SHADOW = { hOffset: '0px', vOffset: '0px', blur: '0px', spreed: '0px' };
  const fillShadow = value => {
    if (Array.isArray(value)) {
      return value.map(item => fillEmpty(item, SHADOW));
    }

    const filled = fillEmpty(value, SHADOW);
    return Array.isArray(filled?.more) ? { ...filled, more: filled.more.map(item => fillEmpty(item, SHADOW)) } : filled;
  };

  const Style = ({ attributes, setAttributes }) => {
    const { padding, shadow } = attributes;

    


    return (
      <>
    
      
          <>
            <PanelBody className="bPlPanelBody" title={__('Pricing Table', 'b-pricing-table')}>
              <SpaceControl
                className="bPlMT20"
                label={__('Padding:', 'b-pricing-table')}
                value={padding}
                onChange={val => setAttributes({ padding: fillEmpty(val, SPACE) })}
                defaults={{ vertical: '35px', horizontal: '25px' }}
              />

              <ShadowControl
                className="bPlMT20"
                label={__('Shadow:', 'b-pricing-table')}
                value={shadow}
                onChange={val => setAttributes({ shadow: fillShadow(val) })}
                defaults={[{ hOffset: '', vOffset: '', blur: '30px', spreed: '', color: '#6e8faf4d', isInset: false }]}
              />
            </PanelBody>

            <ProCard
              title={__('More Style Options', 'b-pricing-table')}
              text={__('Pro adds typography, background, border and button design controls.', 'b-pricing-table')}
            />
          </>
        

        
      </>
    );
  };

  export default Style;
