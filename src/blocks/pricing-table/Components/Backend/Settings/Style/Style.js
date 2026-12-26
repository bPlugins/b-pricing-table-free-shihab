  import { __ } from '@wordpress/i18n';
  import { SpaceControl } from '../../../../../../../../bpl-tools/Components/Deprecated';
  import { PanelBody} from '@wordpress/components';
 
  import ShadowControl from '../../../../../../utils/function';
  import ProCard from '../ProCard';

  const Style = ({ attributes, setAttributes }) => {
    const { padding, shadow } = attributes;

    


    return (
      <>
    
      
          <>
            <PanelBody className="bPlPanelBody" title={__('Pricing Table', 'b-pricing-table')}>
              <SpaceControl
                className="mt20"
                label={__('Padding:', 'b-pricing-table')}
                value={padding}
                onChange={val => setAttributes({ padding: val })}
                defaults={{ vertical: '35px', horizontal: '25px' }}
              />

              <ShadowControl
                className="mt20"
                label={__('Shadow:', 'b-pricing-table')}
                value={shadow}
                onChange={val => setAttributes({ shadow: val })}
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
