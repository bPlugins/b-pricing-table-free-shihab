import { __ } from '@wordpress/i18n';

import Button from '../../../../bpl-tools/Components/Button/Button';
import '../../../../bpl-tools/Admin/Welcome/Changelog/style.scss';

/** Release notes as plain text. The shared bpl-tools component prints the translated texts as HTML. */
const Changelog = ({ slug, changelogs, limit = 5, loadMoreLabel }) => changelogs?.length ? <div className='bPlDashboardChangelog bPlDashboardCard'>
	<h3>{__('Release Notes(Changelog)...', 'b-pricing-table')}</h3>

	<div className='allChangelogs'>
		{changelogs.slice(0, limit).map(({ type, version, list }, index) => <div key={index} className={`changelog ${type}`}>
			<ul className='list'>
				{list?.map((item, token) => <li key={token}>{item}</li>)}
			</ul>

			<p className='time'>{version}</p>
		</div>)}
	</div>

	{loadMoreLabel && <>
		<br />
		<Button className='mt20' target='_blank' rel='noopener noreferrer' href={`https://wordpress.org/plugins/${slug}/#developers`}>{loadMoreLabel}</Button>
	</>}
</div> : null;
export default Changelog;
