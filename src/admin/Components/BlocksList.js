import { useState } from 'react';
import { __, sprintf } from '@wordpress/i18n';

import { closeIcon, demoIcon, docsIcon, searchIcon } from '../../../../bpl-tools/utils/icons';

// The same styles as the bpl-tools Blocks page and card, so the list keeps its look.
import '../../../../bpl-tools/Admin/Blocks/style.scss';
import '../../../../bpl-tools/Admin/Blocks/card.scss';

const isPublished = block => 'published' === block.status || !block.status;

// One block: icon, name and links. There is nothing to switch on or off.
const BlockRow = ({ block, isLinks = true }) => {
	const { title, icon, demo, docs } = block;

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
	</div>;
};

// The blocks in two groups: those of this plugin, and those that come with the separate Pro plugin.
const BlockGroups = ({ allBlocks, blocks, isLinks }) => {
	const proTotal = allBlocks.filter(block => isPublished(block) && block.isPremium).length;

	const groups = [
		{ key: 'free', title: __('In this plugin', 'b-pricing-table'), items: blocks.filter(block => !block.isPremium) },
		{
			key: 'pro',
			title: sprintf(
				// translators: %d: number of blocks
				__('%d more blocks in Pricing Table Pro', 'b-pricing-table'),
				proTotal
			),
			items: blocks.filter(block => block.isPremium)
		}
	];

	return groups.filter(({ items }) => items.length).map(({ key, title, items }) => <section key={key} className='bptbBlocksGroup'>
		<div className='groupHeader'>
			<h4>{title}</h4>

			{'pro' === key && <a href='#/pricing'>{__('View pricing', 'b-pricing-table')}</a>}
		</div>

		<div className='dashboardBlocks'>
			{items.map(block => <BlockRow key={block.name} block={block} isLinks={isLinks} />)}
		</div>
	</section>);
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
		</div>

		{blocks.length
			? <div className='blocksContent'>
				<BlockGroups allBlocks={allBlocks} blocks={blocks} isLinks={true} />
			</div>
			: <h3 className='noBlocksFound'>{__('No blocks found matching your search...', 'b-pricing-table')}</h3>}
	</div>;
};

// Welcome page card: the first ten blocks and a link to the full list.
export const BlocksCard = ({ allBlocks = [] }) => <div className='bPlDashboardBlocksCard bPlDashboardCard'>
	<div className='blocksCardHeader'>
		<h3>{__('Blocks', 'b-pricing-table')}</h3>

		<a href='#/blocks'>{__('View All', 'b-pricing-table')}</a>
	</div>

	<BlockGroups allBlocks={allBlocks} blocks={allBlocks.filter(isPublished).slice(0, 10)} isLinks={false} />
</div>;

export default BlocksList;
