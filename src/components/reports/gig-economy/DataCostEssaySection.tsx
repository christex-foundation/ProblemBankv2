/**
 * Chapter 5: The True Cost of Mobile Data
 * Plain-English prose explanation followed by a collapsible 16-country
 * West Africa affordability dropdown matching the NatCA drawer style.
 *
 * Rules strictly observed:
 * - Every regional rank (#1–#16) and cost figure matches the MoCTI report verbatim.
 * - Never re-sorted; includes a transparent note on the published ordering.
 */

import type { AnnexCountry } from '@/data/reports/gig-economy-feasibility';

export function DataCostEssaySection({
  countries,
}: {
  countries: readonly AnnexCountry[];
}) {
  const leftHalf = countries.slice(0, 8);
  const rightHalf = countries.slice(8, 16);

  return (
    <div>
      {/* Clear book-like narrative explanation — left → right → left visual rhythm */}
      <div className="space-y-7 md:space-y-9 font-serif text-lg md:text-[20px] leading-[1.66] text-foreground/82">
        <p className="max-w-[42rem]">
          World Bank and Cable.co.uk data compiled in the report compare mobile internet prices across 16 West African nations. On paper, Sierra Leone’s average rate of{' '}
          <strong className="font-semibold text-foreground">$0.71 per gigabyte</strong> looks competitive: it costs less in US dollars than mobile data in eleven of the sixteen countries analyzed, including Côte d’Ivoire ($0.74), Liberia ($0.90), and Cabo Verde ($1.13).
        </p>

        <p className="md:ml-auto max-w-[42rem] md:text-right">
          Once local earnings are compared across those same 16 nations, Sierra Leone drops to{' '}
          <strong className="font-semibold text-[#8E2F22]">15th out of 16</strong> for data affordability.{' '}
          <strong className="font-semibold text-foreground">
            $0.71 per GB looks cheap until you earn $42.50 a month.
          </strong>{' '}
          With annual Gross National Income per capita at $510, the lowest in the study, buying 1 GB takes 1.67% of an average monthly income. That burden is 8.8 times heavier than in Ghana ($0.39/GB, 0.19% of monthly GNI) and 8.0 times heavier than in Nigeria ($0.39/GB, 0.21%), the two regional peers competing for the same remote clients.
        </p>

        <p className="max-w-[42rem]">
          For an active remote worker spending 20 GB a month on calls, uploads, and online courses, prepaid bundles cost{' '}
          <strong className="font-semibold text-foreground">$14.20</strong> before landing a paid contract. That single monthly bill consumes{' '}
          <strong className="font-semibold text-[#8E2F22]">33.4% of average monthly income</strong> in Sierra Leone, compared with 3.8% in Ghana. Bringing beginners into remote work takes shared subsidized Wi-Fi, bring-your-own-device (BYOD) Gig Campuses, and lightweight digital products that do not burn through cellular bundles.
        </p>
      </div>

      {/* Collapsible 16-country West Africa ledger matching NatCA Industry Records dropdown */}
      <div className="mt-6 md:mt-8 border-t border-foreground/15">
        <details className="group py-5">
          <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-4 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/75 hover:text-accent transition-colors">
            <span>West Africa Mobile Data Affordability (16 Countries · Raw Figures)</span>
            <span aria-hidden="true" className="text-muted group-open:rotate-45 transition-transform text-base leading-none">
              +
            </span>
          </summary>

          <div className="mt-4 pt-2">
            <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
              <div className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-muted">
                Published Affordability Ranks #1–#16
              </div>
              <div className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-muted">
                Source: World Bank &amp; Cable.co.uk (MoCTI Report)
              </div>
            </div>

            {/* Compact 2-column 8+8 editorial ledger on desktop, single seamless list on mobile */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10">
              {[leftHalf, rightHalf].map((group, gIdx) => (
                <div key={gIdx}>
                  <div
                    className={`${
                      gIdx === 1 ? 'hidden lg:grid' : 'grid'
                    } grid-cols-[28px_1fr_48px_56px_54px] sm:grid-cols-[36px_1fr_64px_74px_76px] gap-1.5 sm:gap-2 py-2.5 border-b border-foreground/15 font-mono text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.1em] sm:tracking-[0.15em] text-muted`}
                  >
                    <span>#</span>
                    <span>Country</span>
                    <span className="text-right">1 GB</span>
                    <span className="text-right">GNI/yr</span>
                    <span className="text-right">% GNI</span>
                  </div>
                  <ol className="divide-y divide-foreground/10 border-b lg:border-b-0 border-foreground/10 last:border-b-0">
                    {group.map((c) => {
                      const isSl = Boolean(c.isSierraLeone);
                      return (
                        <li
                          key={c.country}
                          className={`grid grid-cols-[28px_1fr_48px_56px_54px] sm:grid-cols-[36px_1fr_64px_74px_76px] gap-1.5 sm:gap-2 py-2.5 px-1 items-baseline tabular-nums ${
                            isSl ? 'bg-[#8E2F22]/[0.09] text-[#8E2F22] font-bold' : 'text-foreground/80'
                          }`}
                        >
                          <span
                            className={`font-mono text-[10px] sm:text-[10.5px] ${
                              isSl ? 'text-[#8E2F22] font-bold' : 'text-muted'
                            }`}
                          >
                            #{String(c.rank).padStart(2, '0')}
                          </span>
                          <span className={`text-[13px] sm:text-[13.5px] truncate ${isSl ? 'font-black' : 'font-semibold'}`}>
                            {c.country}
                          </span>
                          <span className="font-mono text-[11px] sm:text-[11.5px] text-right">
                            ${c.costUsd.toFixed(2)}
                          </span>
                          <span className={`font-mono text-[11px] sm:text-[11.5px] text-right ${isSl ? 'text-[#8E2F22]' : 'text-muted'}`}>
                            ${c.gniUsd.toLocaleString('en-US')}
                          </span>
                          <span
                            className={`font-mono text-[11px] sm:text-[11.5px] text-right font-semibold ${
                              isSl
                                ? 'text-[#8E2F22]'
                                : c.pctMonthlyGni <= 0.43
                                  ? 'text-accent'
                                  : 'text-foreground/75'
                            }`}
                          >
                            {c.pctMonthlyGni.toFixed(2)}%
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              ))}
            </div>

            <p className="mt-3 font-mono text-[10px] leading-relaxed text-muted">
              Note: This table keeps ranks #1–#16 verbatim from the published MoCTI table without re-sorting. The published order places Burkina Faso at #11 (0.92%) below The Gambia at #10 (1.78%), and Niger at #16 (1.66%) below Sierra Leone at #15 (1.67%).
            </p>
          </div>
        </details>
      </div>
    </div>
  );
}
