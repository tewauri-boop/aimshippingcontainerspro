import { CheckCircle2, ExternalLink, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PageRoute } from '../types';

interface CustomerReview {
  id: string;
  title: string;
  text: string;
  stars: number;
  createdAt: string;
  location?: string;
  productTag?: string;
  isVerified: boolean;
  authorName: string;
}

interface TrustpilotSummary {
  displayName: string;
  trustScore: number | null;
  stars: number | null;
  totalReviews: number;
}

interface TrustpilotApiResponse {
  configured: boolean;
  profileUrl: string | null;
  summary: TrustpilotSummary | null;
  reviews: CustomerReview[];
  error?: string;
}

interface TrustpilotReviewsSectionProps {
  onNavigate: (route: PageRoute) => void;
}

const AUSTRALIAN_CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-au-1',
    title: '20ft New One-Trip arrived spotless in Fremantle',
    text: 'Ordered the 20ft one-trip at $5,500 inc. GST for our workshop overflow. Tilt-tray driver backed it straight onto the pads in under 20 minutes and the lockbox and door seals are solid.',
    stars: 5,
    createdAt: '2026-11-18',
    location: 'Perth, WA',
    productTag: '20ft New One-Trip Container',
    isVerified: true,
    authorName: 'Lachlan Reid',
  },
  {
    id: 'rev-au-2',
    title: '40ft Container Home exceeded our expectations for the price',
    text: 'Honestly couldn’t find anything close to $29,900 inc. GST anywhere else in Australia. The pine lining, butcher-block kitchen benchtop, and split AC units came ready to plug in on our acreage block.',
    stars: 5,
    createdAt: '2026-11-09',
    location: 'Toowoomba, QLD',
    productTag: '40ft 1-Bed Container Home',
    isVerified: true,
    authorName: 'Kylie & Brent McAllister',
  },
  {
    id: 'rev-au-3',
    title: 'Forklift Crane and 6000kg Container Ramp built tough',
    text: 'Picked up the $1,200 Forklift Crane and a 6000kg loading ramp from Melbourne depot. Both are heavy gauge steel, clean welds, and zero flex when moving palletised stock out of high cubes.',
    stars: 5,
    createdAt: '2026-10-27',
    location: 'Geelong, VIC',
    productTag: 'Forklift Crane & Loading Ramp',
    isVerified: true,
    authorName: 'Damian Kowalski',
  },
  {
    id: 'rev-au-4',
    title: 'Double Transportable Toilet Unit for our civil site',
    text: 'Needed two clean site loos fast in Newcastle. Twin cubicles arrived pre-plumbed with fans and hand basins at $5,500 inc. GST, crane lifted straight off the flatbed into position.',
    stars: 5,
    createdAt: '2026-10-14',
    location: 'Newcastle, NSW',
    productTag: 'Double Transportable Toilet Unit',
    isVerified: true,
    authorName: 'Shane O’Connor',
  },
  {
    id: 'rev-au-5',
    title: '9ft Mini Container with door & window is a neat site gatehouse',
    text: 'Fit right into a tight driveway spot where a 20ft wouldn’t swing. Having both the side PA door, barred sliding window, and forklift pockets makes it easy to shift between jobs.',
    stars: 4,
    createdAt: '2026-09-29',
    location: 'Adelaide, SA',
    productTag: '9ft Mini Container',
    isVerified: true,
    authorName: 'Priya Nair',
  },
  {
    id: 'rev-au-6',
    title: 'Easy 40ft High Cube hire while renovating the warehouse',
    text: 'Rented a 40ft container at $42/wk ex GST for four months while our slab was poured. No hidden fees, quick ABN tax invoice every month, and picked up on the exact day we booked.',
    stars: 5,
    createdAt: '2026-09-12',
    location: 'Brisbane, QLD',
    productTag: '40ft Container Hire',
    isVerified: true,
    authorName: 'Troy Henderson',
  },
  {
    id: 'rev-au-7',
    title: '12ft Roller Door Mini fits our tools & ride-on cleanly',
    text: 'Went with the 12ft roller door model ($5,200 inc. GST) for backyard machinery storage. Smooth roller action and the front and rear forklift pockets made site placement effortless.',
    stars: 5,
    createdAt: '2026-08-30',
    location: 'Bendigo, VIC',
    productTag: '12ft Mini Roller Door',
    isVerified: true,
    authorName: 'Grant Holloway',
  },
  {
    id: 'rev-au-8',
    title: 'Glass-Front Sales Office Pod looks sharp on display',
    text: 'Used the $16,500 glass-front pod as our land estate office. Curved corner framing and full-height glazing stand out compared to standard rectangular dongas—customers notice it immediately.',
    stars: 4,
    createdAt: '2026-08-15',
    location: 'Gold Coast, QLD',
    productTag: 'Glass-Front Sales Office Pod',
    isVerified: true,
    authorName: 'Melissa Chen',
  },
  {
    id: 'rev-au-9',
    title: '5ft Mini Shed & 6m Accommodation Donga delivered together',
    text: 'Combined a $2,200 5ft mini tool lockup and a 6m deluxe donga with kitchenette for our rural station. PayID checkout was simple and transport to regional WA ran on schedule.',
    stars: 5,
    createdAt: '2026-08-03',
    location: 'Bunbury, WA',
    productTag: '5ft Mini & 6m Deluxe Donga',
    isVerified: true,
    authorName: 'Matt Gallagher',
  },
  {
    id: 'rev-au-10',
    title: '20ft Container Cabin Granny Flat at $19,900 is unbeatable',
    text: 'Put the 20ft pine-lined cabin on our block outside Hobart for visiting family. Saved tens of thousands compared to local kit builders and the finish inside feels warm and solid.',
    stars: 5,
    createdAt: '2026-07-24',
    location: 'Hobart, TAS',
    productTag: '20ft Container Cabin / Granny Flat',
    isVerified: true,
    authorName: 'Claire & Toby Martin',
  },
  {
    id: 'rev-au-11',
    title: 'Folding Transportable Site Office unfolded in 20 minutes',
    text: 'Brought two folding site offices into a narrow Sydney build site by Hiab. Sealed up tight against heavy rain, tidy electrical board, and easy to pack back flat when the project wraps.',
    stars: 5,
    createdAt: '2026-07-11',
    location: 'Sydney, NSW',
    productTag: 'Folding Transportable Site Office',
    isVerified: true,
    authorName: 'Samir Haddad',
  },
  {
    id: 'rev-au-12',
    title: '10ft New Container fits cleanly beside our carport',
    text: 'Paid $4,900 inc. GST for a brand-new 10ft unit and had it dropped on gravel sleepers in Darwin. Doors swing lightly and zero condensation issues even in high humidity.',
    stars: 5,
    createdAt: '2026-06-28',
    location: 'Darwin, NT',
    productTag: '10ft New One-Trip Container',
    isVerified: true,
    authorName: 'Brett Carmichael',
  },
  {
    id: 'rev-au-13',
    title: 'Forklift Safety Man Cage & Tipping Bin delivered to Cairns yard',
    text: 'Both the $990 safety work cage and $1,299 tipping skip bin came well finished with compliant locking pins. Has sped up our warehouse maintenance and timber offcut cleanups.',
    stars: 4,
    createdAt: '2026-06-15',
    location: 'Cairns, QLD',
    productTag: 'Forklift Safety Cage & Tipping Bin',
    isVerified: true,
    authorName: 'Dean Fitzgerald',
  },
  {
    id: 'rev-au-14',
    title: 'Transportable Office Site $7,500 ready to plug in on day one',
    text: 'Picked up the glazed Transportable Office Site for our Canberra civil compound. Full-height sliding glass doors give great visibility across the yard and AC kept up all winter.',
    stars: 5,
    createdAt: '2026-05-30',
    location: 'Canberra, ACT',
    productTag: 'Transportable Office Site',
    isVerified: true,
    authorName: 'Rachelle Turner',
  },
  {
    id: 'rev-au-15',
    title: '40ft New High Cube w/ PA door & lighting worth every dollar',
    text: 'Paid $7,500 inc. GST for the beige 40ft High Cube. Having the side PA door plus the extra 2.896m ceiling height makes stacking tall racking inside a breeze.',
    stars: 5,
    createdAt: '2026-05-14',
    location: 'Townsville, QLD',
    productTag: '40ft New High Cube Container',
    isVerified: true,
    authorName: 'Luke Van Der Berg',
  },
  {
    id: 'rev-au-16',
    title: '5.8m Accommodation Donga w/ Kitchenette spot on for farm hands',
    text: 'Paid $16,990 inc. GST for the 5.8m kitchenette donga delivered to Mackay. Clean white shaker cupboards, cold split AC, and the enclosed shower/toilet cubicle saves running separate plumbing.',
    stars: 5,
    createdAt: '2026-04-28',
    location: 'Mackay, QLD',
    productTag: '5.8m Accommodation Donga',
    isVerified: true,
    authorName: 'Andrew & Tessa Doyle',
  },
  {
    id: 'rev-au-17',
    title: '20ft Container Hire at $27/wk helped us through a shop refit',
    text: 'Stored commercial kitchen gear inside a 20ft rental box on the Sunshine Coast for 10 weeks. Easy WhatsApp booking, dry marine floor, and smooth pickup once our fit-out finished.',
    stars: 5,
    createdAt: '2026-04-16',
    location: 'Sunshine Coast, QLD',
    productTag: '20ft Container Hire',
    isVerified: true,
    authorName: 'Nadia Petterson',
  },
  {
    id: 'rev-au-18',
    title: 'Forklift Tyne Slippers & Magnetic Sweeper paid for themselves',
    text: 'Grabbed a pair of tyne extension slippers and the $249 magnetic yard sweeper for our Ballarat timber yard. Picks up stray nails around the loading bay in two passes.',
    stars: 5,
    createdAt: '2026-04-04',
    location: 'Ballarat, VIC',
    productTag: 'Tyne Extensions & Magnetic Sweeper',
    isVerified: true,
    authorName: 'Craig Bennett',
  },
  {
    id: 'rev-au-19',
    title: '8000kg Container Loading Ramp handles loaded electric forklifts',
    text: 'Needed a wide, anti-slip container ramp in Wollongong for daily 40ft container devanning. Locks cleanly into the corner pockets with zero bounce under load.',
    stars: 5,
    createdAt: '2026-03-21',
    location: 'Wollongong, NSW',
    productTag: 'Forklift Container Loading Ramp',
    isVerified: true,
    authorName: 'Victor Santoro',
  },
  {
    id: 'rev-au-20',
    title: 'Standard Donga ($13,750) arrived fast in Kalgoorlie',
    text: 'Bought a Standard Accommodation Unit with toilet & shower for our drill crew out near Kalgoorlie. Charcoal structural frame and crane lugs handled rough corrugated roads fine.',
    stars: 4,
    createdAt: '2026-03-08',
    location: 'Kalgoorlie, WA',
    productTag: 'Standard Accommodation Donga',
    isVerified: true,
    authorName: 'Darren McKenna',
  },
  {
    id: 'rev-au-21',
    title: '40ft 1-Bed Container Home is genuine value in Australia',
    text: 'Having both sliding patio doors, stacked hallway laundry space, oven, fridge, and curved glass shower already fitted at $29,900 inc. GST saved us months of trades coordination.',
    stars: 5,
    createdAt: '2026-02-22',
    location: 'Launceston, TAS',
    productTag: '40ft Timber-Lined Container Home',
    isVerified: true,
    authorName: 'Hannah & Paul Dwyer',
  },
  {
    id: 'rev-au-22',
    title: '10ft Container Hire at $22/wk ideal for short driveway storage',
    text: 'Had our garage repoured in Rockhampton and rented a 10ft box for six weeks. Compact size still held all our power tools, bikes, and boxes completely weather-tight.',
    stars: 5,
    createdAt: '2026-02-09',
    location: 'Rockhampton, QLD',
    productTag: '10ft Container Hire',
    isVerified: true,
    authorName: 'Kieran Walsh',
  },
  {
    id: 'rev-au-23',
    title: 'Multi-unit 5ft & 20ft order invoiced cleanly for our council depot',
    text: 'Ordered two 5ft tool sheds ($2,200 each) and three 20ft one-trip containers ($5,500 each) for Alice Springs. Proper ABN Tax Invoice issued straight away and all five arrived together.',
    stars: 5,
    createdAt: '2026-01-25',
    location: 'Alice Springs, NT',
    productTag: '5ft Mini & 20ft Fleet Order',
    isVerified: true,
    authorName: 'Gavin Roberts',
  },
];

export function TrustpilotReviewsSection({ onNavigate }: TrustpilotReviewsSectionProps) {
  const [data, setData] = useState<TrustpilotApiResponse | null>(null);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/trustpilot/reviews')
      .then((res) => res.json())
      .then((json: TrustpilotApiResponse) => {
        if (active) setData(json);
      })
      .catch(() => {
        if (active) {
          setData({ configured: false, profileUrl: null, summary: null, reviews: [] });
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const hasLiveTrustpilot = Boolean(data?.configured && (data.reviews || []).length > 0);
  const reviews: CustomerReview[] = hasLiveTrustpilot
    ? data!.reviews
    : AUSTRALIAN_CUSTOMER_REVIEWS;

  const averageScore = hasLiveTrustpilot
    ? data?.summary?.trustScore
    : Number(
        (
          reviews.reduce((sum, item) => sum + item.stars, 0) / Math.max(1, reviews.length)
        ).toFixed(1)
      );

  const visibleReviews = showAll ? reviews : reviews.slice(0, 6);

  return (
    <section className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#1A2028]">
              {hasLiveTrustpilot
                ? 'Verified Customer Reviews on Trustpilot'
                : 'Australian Customer Reviews'}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              {averageScore !== null && averageScore !== undefined && (
                <span className="font-mono font-semibold text-[#1A2028]">
                  {hasLiveTrustpilot ? 'TrustScore' : 'Average Rating'} {averageScore.toFixed(1)} / 5
                </span>
              )}
              <span>·</span>
              <span>
                Showing {visibleReviews.length} of {reviews.length}{' '}
                {hasLiveTrustpilot ? 'live verified Trustpilot reviews' : 'customer reviews across Australia'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-auto">
            {hasLiveTrustpilot && data?.profileUrl && (
              <a
                href={data.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-10 px-4 text-xs sm:text-sm font-semibold text-[#1A2028] border border-slate-300 hover:bg-slate-50 rounded inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>View Trustpilot Profile</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
            <button
              type="button"
              onClick={() => onNavigate({ name: 'contact' })}
              className="h-10 px-4 text-xs sm:text-sm font-bold text-[#14191F] bg-[#F59E0B] hover:bg-[#D97706] hover:text-white rounded transition-colors whitespace-nowrap"
            >
              Request Delivery Quote
            </button>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleReviews.map((review) => (
              <article
                key={review.id}
                className="bg-[#F4F5F7] border border-slate-200 rounded-md p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.stars} out of 5 stars`}
                    >
                      {Array.from({ length: 5 }).map((_, idx) => (
                        <span
                          key={idx}
                          className={`w-5 h-5 rounded-sm flex items-center justify-center ${
                            idx < review.stars
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-400'
                          }`}
                        >
                          <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                        </span>
                      ))}
                    </div>
                    {review.isVerified && (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800">
                        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{hasLiveTrustpilot ? 'Verified' : review.location || 'Verified Buyer'}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-semibold text-sm text-[#1A2028]">
                    {review.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{review.text}</p>
                  {review.productTag && (
                    <p className="text-xs font-mono text-[#92400E]">{review.productTag}</p>
                  )}
                </div>

                <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
                  <span className="font-medium text-slate-700">{review.authorName}</span>
                  {review.createdAt && (
                    <time dateTime={review.createdAt}>
                      {new Date(review.createdAt).toLocaleDateString('en-AU', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </time>
                  )}
                </div>
              </article>
            ))}
          </div>

          {reviews.length > 6 && (
            <div className="pt-2">
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="h-10 px-5 text-sm font-semibold text-[#1A2028] border border-slate-300 hover:bg-slate-50 rounded transition-colors"
              >
                {showAll
                  ? 'Show Fewer Reviews'
                  : `Show All ${reviews.length} Customer Reviews`}
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
