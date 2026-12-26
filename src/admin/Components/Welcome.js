import { __, sprintf } from '@wordpress/i18n';
import { withSelect } from '@wordpress/data';
import Button from '../../../../bpl-tools/Components/Button/Button';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import ProAds from './ProAds';
import { BlocksCard } from './BlocksList';
import GettingStartedTabs from './GettingStartedTabs';
import supportThumbnail from '../../../../bpl-tools/Admin/assets/image/support.png';

const PlusIcon = () => <svg viewBox='0 0 24 24' width={15} height={15} fill='none' stroke='currentColor' strokeWidth={2.4} strokeLinecap='round' strokeLinejoin='round'>
    <line x1='12' y1='5' x2='12' y2='19' />
    <line x1='5' y1='12' x2='19' y2='12' />
</svg>;
const CrownIcon = () => <svg viewBox='0 0 24 24' width={14} height={15} fill='none' stroke='currentColor' strokeWidth={1.8} strokeLinecap='round' strokeLinejoin='round'>
    <path d='M3 17l3-9 4 5 2-7 2 7 4-5 3 9' />
    <line x1='3' y1='21' x2='21' y2='21' />
</svg>;
const ArrowRightIcon = () => <svg viewBox='0 0 24 24' width={13} height={13} fill='none' stroke='currentColor' strokeWidth={2.5} strokeLinecap='round' strokeLinejoin='round'>
    <line x1='5' y1='12' x2='19' y2='12' />
    <polyline points='12 5 19 12 12 19' />
</svg>;
const GridIcon = () => <svg viewBox='0 0 24 24' width={14} height={14} fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <rect x='3' y='3' width='7' height='7' rx='1' />
    <rect x='14' y='3' width='7' height='7' rx='1' />
    <rect x='3' y='14' width='7' height='7' rx='1' />
    <rect x='14' y='14' width='7' height='7' rx='1' />
</svg>;

const FACEBOOK_ICON = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 292 512' fill='#1877F2' width={18} height={18}>
    <path d='m66 299.3v212.7h116v-212.7h86.5l18-97.8h-104.5v-34.6c0-51.7 20.3-71.5 72.7-71.5 16.3 0 29.4 0.4 37 1.2v-88.7c-14.3-3.9-49.3-7.9-69.5-7.9-106.9 0-156.2 50.5-156.2 159.4v42.1h-66v97.8z' />
</svg>;

/**
 * Default `helpItems` factory — used when the consumer doesn't pass its own.
 * Mirrors the four CTAs every bPlugins V4 dashboard ships with.
 */
const defaultHelpItems = ({ slug, name = __('this plugin', 'b-pricing-table') }) => [
    {
        title: __('Need any Assistance?', 'b-pricing-table'),
        description: __('Our Expert Support Team is always ready to help you out promptly.', 'b-pricing-table'),
        link: 'https://bplugins.com/support',
        linkText: __('Contact Support', 'b-pricing-table'),
        image: supportThumbnail
    },
    {
        titleIcon: FACEBOOK_ICON,
        title: __('Join Our Community', 'b-pricing-table'),
        description: __('Get tutorials, plugin updates, feature announcements, and support from other WordPress users.', 'b-pricing-table'),
        link: 'https://facebook.com/groups/1828495198556137',
        linkText: __('Join Now →', 'b-pricing-table')
    },
    {
        title: __('Request A Feature', 'b-pricing-table'),
        description: sprintf(
            // translators: %s: plugin name
            __('Have an idea that would make %s even better? Let us know — we love hearing from you.', 'b-pricing-table'),
            name
        ),
        link: 'https://bplugins.com/support/',
        linkText: __('Submit Request →', 'b-pricing-table')
    },
    {
        title: sprintf(
            // translators: %s: plugin name
            __('Loving %s? ⭐', 'b-pricing-table'),
            name
        ),
        description: __("We're a small team pouring our heart into this plugin — your honest review keeps us going and helps other WordPress creators discover it. It only takes 30 seconds, and it means the world to us. 🙏", 'b-pricing-table'),
        link: slug ? `https://wordpress.org/support/plugin/${slug}/reviews/#new-post` : '',
        linkText: __('Leave a Review', 'b-pricing-table')
    }
];

/**
 * Welcome (V4 sharp-edge dashboard hero)
 *
 * Layout: Getting Started tabs + Welcome card hero row, Changelog + ProAds row,
 * a block-section row (the plugin's blocks), and four help cards along the
 * bottom. Ported to match the Advanced Post Block V4 dashboard.
 */
const Welcome = (props) => {
    const {
        name,
        version,
        slug,
        
        media,
        pages,
        startButton,
        primaryCtaLabel = __('Get Started', 'b-pricing-table'),
        tagline,
        layouts,
        layoutsLabel = __('Layouts', 'b-pricing-table'),
        gettingStartedTabs,
        helpItems,
        children,
        currentUser
    } = props;

    const { thumbnail, svg: BannerArt } = media || {};

    const firstName = currentUser?.name ? currentUser.name.split(/\s+/)[0] : '';

    const resolvedTagline = (() => {
        const fallback = sprintf(
            // translators: %s: plugin name
            __('Build faster in WordPress with %s — no code required.', 'b-pricing-table'),
            name || __('this plugin', 'b-pricing-table')
        );
        const template = tagline || fallback;
        return template.replace('{firstName}', firstName);
    })();

    const resolvedHelpItems = helpItems || defaultHelpItems({ slug, name });

    return <div className='bp3dWelcomeLayout bp3dWelcomeLayoutV3'>
        <div className='bp3dHeroRow'>
            <GettingStartedTabs pages={pages} tabs={gettingStartedTabs} />

            <div className='bp3dWelcomeCard bPlDashboardCard'>
                <div className='bp3dWelcomeCardBody'>
                    <div className='bp3dWelcomeStatusRow'>
                        <span className='bp3dWelcomeStatus'>
                            <span className='bp3dWelcomeStatusDot' aria-hidden='true' />
                            {__('Plugin active', 'b-pricing-table')}
                        </span>

                        <span className={`bp3dWelcomePlan isFree`}>
                            
                        </span>

                        {version && <span className='bp3dWelcomeVer'>v{version}</span>}
                    </div>

                    {name && <h2>{sprintf(
                        // translators: %s: plugin name
                        __('Welcome to %s', 'b-pricing-table'),
                        name
                    )}</h2>}

                    <p className='bp3dWelcomeTagline'>
                        {firstName ? <>Hi <strong>{firstName}</strong>, {resolvedTagline}</> : resolvedTagline}
                    </p>

                    {(BannerArt || thumbnail) && <div className='bp3dWelcomeBanner'>
                        {BannerArt
                            ? <BannerArt className='bp3dWelcomeBannerArt' role='img' aria-label={name} />
                            : <img src={thumbnail} alt={name} />}
                    </div>}

                    {layouts?.length > 0 && <div className='bp3dWelcomeFormats'>
                        <span className='bp3dWelcomeFormatsLabel'>{layoutsLabel}</span>
                        {layouts.map((f) => <span key={f} className='bp3dWelcomeFormat'>{f}</span>)}
                    </div>}

                    <div className='bp3dWelcomeButtons'>
                        {startButton?.url && startButton?.label && <Button
                            className='bp3dWelcomeBtn bp3dWelcomeBtnPrimary'
                            href={startButton.url}
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <PlusIcon />
                            {primaryCtaLabel}
                        </Button>}

                        <Button className='bp3dWelcomeBtn bp3dWelcomeBtnSecondary' href='#/demos'>
                            <GridIcon />
                            {__('View Demos', 'b-pricing-table')}
                        </Button>

                         <a className='bp3dWelcomeBtnGhost' href='#/pricing'>
                            <CrownIcon />
                            {__('Upgrade to Pro', 'b-pricing-table')}
                            <ArrowRightIcon />
                        </a>
                    </div>
                </div>
            </div>
        </div>

        <div className='bp3dExtraRow'>
            <BlocksCard {...props} />
            {children}
        </div>

        <div className='bp3dContentRow'>
            <Changelog {...props} />
            <ProAds {...props} />
        </div>

        <div className='bp3dHelpRow'>
            {resolvedHelpItems.map((item, index) => item.link && <div key={index} className='bp3dHelpCard bPlDashboardCard'>
                {item.image && <figure>
                    <img src={item.image} alt={item.title} />
                </figure>}

                <h4>{item.title} {item.titleIcon}</h4>

                <p>{item.description}</p>

                <Button href={item.link} target='_blank' rel='noopener noreferrer'>{item.linkText}</Button>
            </div>)}
        </div>
    </div>;
};

export default withSelect((select) => {
    const core = select('core');
    return {
        currentUser: core?.getCurrentUser?.()
    };
})(Welcome);
