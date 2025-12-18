'use client';

export function ActiveCampaigns() {
  const campaigns = [
    {
      id: 1,
      title: 'DeFi Protocol Launch',
      description: 'Join our community and earn USDC rewards',
      rewardPool: '$5,000 USDC',
      endsIn: '2h',
    },
    {
      id: 2,
      title: 'NFT Collection Drop',
      description: 'Get whitelisted for exclusive mint access',
      rewardPool: 'WL + 0.1 ETH',
      endsIn: '3d',
    },
    {
      id: 3,
      title: 'Gaming DAO Quest',
      description: 'Complete tasks and earn governance tokens',
      rewardPool: '10K $GAME',
      endsIn: '7d',
    },
  ];

  return (
    <section className="relative bg-zinc-50 py-20 px-4 sm:px-6 lg:px-8 dark:bg-black">
      <div className="mx-auto max-w-4xl lg:max-w-5xl">
        {/* Main Title */}
        <h2 className="mb-12 text-center text-4xl font-bold text-zinc-900 dark:text-white sm:text-5xl lg:text-6xl">
          Join active campaigns happening now
        </h2>

        {/* Campaign Cards Grid */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-[#F1F5F9] p-6 transition-all hover:shadow-xl dark:border-zinc-700 dark:bg-[#1F2937]"
            >
              {/* Top Row - Live Tag and Timer */}
              <div className="mb-4 flex items-center justify-between">
                {/* Live Tag */}
                <span className="rounded-lg bg-zinc-300 px-3 py-1 text-xs font-medium text-zinc-700 dark:bg-zinc-600 dark:text-zinc-200">
                  Live
                </span>
                {/* Ends In Timer */}
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-300">
                  Ends in {campaign.endsIn}
                </span>
              </div>

              {/* Campaign Title */}
              <h3 className="mb-3 text-2xl font-bold text-zinc-900 dark:text-white">
                {campaign.title}
              </h3>

              {/* Description */}
              <p className="mb-4 text-zinc-600 dark:text-zinc-400">
                {campaign.description}
              </p>

              {/* Reward Pool */}
              <p className="mb-6 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Reward Pool: {campaign.rewardPool}
              </p>

              {/* Join Campaign Button */}
              <button className="w-full rounded-lg border-2 border-zinc-900 bg-transparent px-4 py-3 text-sm font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-zinc-900">
                Join campaign
              </button>
            </div>
          ))}
        </div>

        {/* View All Campaigns Button */}
        <div className="flex justify-center">
          <button className="rounded-lg border-2 border-zinc-900 bg-transparent px-8 py-3 text-base font-semibold text-zinc-900 transition-colors hover:bg-zinc-900 hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-zinc-900">
            View all campaigns
          </button>
        </div>
      </div>
    </section>
  );
}

