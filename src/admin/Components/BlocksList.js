import { useState } from 'react';
import { __ } from '@wordpress/i18n';

import { closeIcon, demoIcon, docsIcon, searchIcon } from '../../../../bpl-tools/utils/icons';

// The same styles as the bpl-tools Blocks page and card, so the list keeps its look.
import '../../../../bpl-tools/Admin/Blocks/style.scss';
import '../../../../bpl-tools/Admin/Blocks/card.scss';

const isPublished = block => 'published' === block.status || !block.status;

// One block: icon, name and links. There is nothing to switch on or off.
const BlockRow = ({ block, isLinks = true }) => {
	const { title, icon, demo, docs, isPremium } = block;

	return <div className='block'>
		<div className='icon'>{icon}</div>

		<div className='name'>
			<p className='blockTitle'>{title}</p>
		</div>

		{isLinks && demo && <a className='actionBtn' href={demo} target='_blank' rel='noopener noreferrer' aria-label={__('Demo', 'b-pricing-table')}>
			{demoIcon}
		</a>}

		{isLinks && docs && <a className='actionBtn' href={docs} target='_blank' rel='noopener noreferrer' aria-label={__('Documentation', 'b-pricing-table')}>
			{docsIcon}
		</a>}

		{isPremium && <p className='blockBadge bptbProBadge'>{__('Pro', 'b-pricing-table')}</p>}
	</div>;
};

// Blocks page: every block with a search box.
const BlocksList = ({ allBlocks = [] }) => {
	const [searchTerm, setSearchTerm] = useState('');

	const query = searchTerm.trim().toLowerCase();
	const blocks = allBlocks.filter(block => isPublished(block) && block.title.toLowerCase().includes(query));

	return <div className='bPlDashboardBlocks'>
		<div className='blocksTop'>
			<h2>{__('All Blocks', 'b-pricing-table')}</h2>

			<div className='blocksSearch'>
				{searchIcon}

				<input type='text' className='search-input' placeholder={__('Search...', 'b-pricing-table')} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />

				{searchTerm && <span onClick={() => setSearchTerm('')}>{closeIcon}</span>}
			</div>

			<p className='bptbBlocksNote'>
				{__('Blocks marked Pro come with the Pro version.', 'b-pricing-table')}{' '}
				<a href='#/pricing'>{__('View pricing', 'b-pricing-table')}</a>
			</p>
		</div>

		{blocks.length
			? <div className='blocksContent'>
				<div className='dashboardBlocks'>
					{blocks.map(block => <BlockRow key={block.name} block={block} />)}
				</div>
			</div>
			: <h3 className='noBlocksFound'>{__('No blocks found matching your search...', 'b-pricing-table')}</h3>}
	</div>;
};

// Welcome page card: the first nine blocks and a link to the full list.
export const BlocksCard = ({ allBlocks = [] }) => <div className='bPlDashboardBlocksCard bPlDashboardCard'>
	<div className='blocksCardHeader'>
		<h3>{__('Blocks', 'b-pricing-table')}</h3>

		<a href='#/blocks'>{__('View All', 'b-pricing-table')}</a>
	</div>

	<div className='dashboardBlocks'>
		{allBlocks.filter(isPublished).slice(0, 9).map(block => <BlockRow key={block.name} block={block} isLinks={false} />)}
	</div>
</div>;

export default BlocksList;
