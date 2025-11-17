import { useState } from 'react';
import imgCleanShot20251020At1541291 from "figma:asset/ba8ebc445099a53a0f5a0d3f97c6064ff0c837d5.png";

interface BlastResultsProps {
  searchData: any;
  onNewSearch: () => void;
}

export function BlastResults({ searchData, onNewSearch }: BlastResultsProps) {
  const [currentTab, setCurrentTab] = useState('graphic');

  // Mock results data
  const mockResults = [
    {
      id: 'P01308',
      name: 'Human insulin precursor',
      identity: 100,
      coverage: 100,
      evalue: '6e-128',
      range: { start: 1, end: 253 }
    },
    {
      id: 'P01326',
      name: 'Mus musculus insulin',
      identity: 100,
      coverage: 100,
      evalue: '6e-128',
      range: { start: 1, end: 253 }
    },
    {
      id: 'P01325',
      name: 'Rattus norvegicus insulin',
      identity: 100,
      coverage: 100,
      evalue: '6e-128',
      range: { start: 1, end: 253 }
    },
    {
      id: 'P01317',
      name: 'Sus scrofa insulin precursor',
      identity: 100,
      coverage: 100,
      evalue: '6e-128',
      range: { start: 1, end: 253 }
    },
    {
      id: 'P01316',
      name: 'Canis familiaris insulin',
      identity: 100,
      coverage: 100,
      evalue: '6e-128',
      range: { start: 1, end: 253 }
    },
  ];

  return (
    <div className="bg-white relative w-full min-h-screen">
      {/* Header */}
      <div className="absolute bg-[#d9d9d9] h-[93px] left-0 overflow-clip top-0 w-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[30px] text-black text-nowrap top-[18px] whitespace-pre">BLASTP Results - Graphic View</p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[16px] text-black text-nowrap top-[54px] whitespace-pre">Job: Spike_Protein_Analysis | RID: PBLASTU88024</p>

        <div className="absolute bg-[rgba(245,245,245,0.5)] h-[29px] left-[780px] rounded-[10px] top-[25px] w-[74px]">
          <button className="box-border content-stretch flex flex-col gap-[10px] h-[29px] items-center justify-center overflow-clip px-[14px] py-[12px] relative rounded-[inherit] w-[74px]">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">Edit search</p>
          </button>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>

        <div className="absolute bg-[rgba(245,245,245,0.5)] h-[29px] left-[865px] rounded-[10px] top-[25px] w-[74px]">
          <button className="box-border content-stretch flex flex-col gap-[10px] h-[29px] items-center justify-center overflow-clip px-[14px] py-[12px] relative rounded-[inherit] w-[74px]">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">Save</p>
          </button>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>

        <div className="absolute bg-[rgba(245,245,245,0.5)] h-[29px] left-[950px] rounded-[10px] top-[25px] w-[74px]">
          <button className="box-border content-stretch flex flex-col gap-[10px] h-[29px] items-center justify-center overflow-clip px-[14px] py-[12px] relative rounded-[inherit] w-[74px]">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">Help</p>
          </button>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>
      </div>

      {/* Success Banner */}
      <div className="absolute left-1/2 top-[108px] translate-x-[-50%] w-[1022px] bg-white px-6 py-3 border border-slate-300 rounded">
        <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[14px] text-black">
          Search completed successfully: 150 sequences with significant similarity found
        </p>
      </div>

      {/* Summary Stats */}
      <div className="absolute bg-neutral-100 h-[62px] left-1/2 not-italic overflow-clip rounded-[5px] text-black top-[171px] translate-x-[-50%] w-[1022px]">
        <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[17px] leading-[normal] left-[31px] text-[14px] top-[30px] w-[172px]">
          <p className="mb-0">87 amino acids</p>
        </div>
        <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[17px] leading-[normal] left-[203px] text-[14px] top-[30px] w-[172px]">
          <p className="mb-0">ClusteredNR</p>
        </div>
        <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[17px] leading-[normal] left-[417px] text-[14px] top-[30px] w-[172px]">
          <p className="mb-0">BLASTP</p>
        </div>
        <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[17px] leading-[normal] left-[639px] text-[14px] top-[30px] w-[172px]">
          <p className="mb-0">150 sequences</p>
        </div>
        <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold leading-[normal] left-[850px] text-[14px] top-[30px] w-[172px]">45 seconds</p>
        
        <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16px] leading-[normal] left-[31px] text-[12px] top-[14px] w-[93px]">
          <p className="mb-0">QUERY LENGTH</p>
        </div>
        <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16px] leading-[normal] left-[203px] text-[12px] top-[14px] w-[93px]">
          <p className="mb-0">DATABASE</p>
        </div>
        <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16px] leading-[normal] left-[417px] text-[12px] top-[14px] w-[93px]">
          <p className="mb-0">ALGORITHM</p>
        </div>
        <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16px] leading-[normal] left-[639px] text-[12px] top-[14px] w-[143px]">
          <p className="mb-0">ALIGNMENTS FOUND</p>
        </div>
        <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[16px] leading-[normal] left-[850px] text-[12px] top-[14px] w-[93px]">
          <p className="mb-0">SEARCH TIME</p>
        </div>
      </div>

      {/* Sidebar - Left */}
      <div className="absolute left-[16px] top-[258px] w-[214px] space-y-4">
        {/* Quick Filters */}
        <div className="bg-[#d9d9d9] h-[194px] rounded-[10px]">
          <div className="h-[194px] overflow-clip relative rounded-[inherit] w-[214px]">
            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[12px] not-italic text-[12px] text-black text-nowrap top-[14px] whitespace-pre">Quick filters</p>
            
            <div className="absolute bg-white h-[157px] left-0 overflow-clip top-[37px] w-[214px]">
              <div className="absolute h-[21px] left-[20px] rounded-[5px] top-[15px] w-[169px] border border-[rgba(0,0,0,0.7)] flex items-center justify-center">
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black text-nowrap">{`High identity (>90%)`}</p>
              </div>
              <div className="absolute h-[21px] left-[20px] rounded-[5px] top-[49px] w-[169px] border border-[rgba(0,0,0,0.7)] flex items-center justify-center">
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black text-nowrap">Moderate identity (50-90%)</p>
              </div>
              <div className="absolute h-[21px] left-[20px] rounded-[5px] top-[83px] w-[169px] border border-[rgba(0,0,0,0.7)] flex items-center justify-center">
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black text-nowrap">{`E- value < 1e- 50`}</p>
              </div>
              <div className="absolute h-[21px] left-[22px] rounded-[5px] top-[117px] w-[169px] border border-[rgba(0,0,0,0.7)] flex items-center justify-center">
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black text-nowrap">{`Coverage > 80%`}</p>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>

        {/* Custom Filters */}
        <div className="bg-[#d9d9d9] h-[263px] rounded-[10px]">
          <div className="h-[263px] overflow-clip relative rounded-[inherit] w-[214px]">
            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[12px] not-italic text-[12px] text-black text-nowrap top-[14px] whitespace-pre">Custom Filters</p>
            
            <div className="absolute bg-white h-[226px] left-0 overflow-clip top-[37px] w-[214px] px-5 py-4">
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black mb-1">Minimum % Identity</p>
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black mb-2">0%</p>
              <div className="bg-[#d9d9d9] h-[5px] rounded-[10px] w-[177px] mb-4" />
              
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black mb-1">Minimum Coverage (%)</p>
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black mb-2">0%</p>
              <div className="bg-[#d9d9d9] h-[5px] rounded-[10px] w-[177px] mb-4" />
              
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black mb-2">Maximum E-value</p>
              <select className="bg-white h-[21px] rounded-[10px] w-[142px] px-2 text-[12px] border border-[#d9d9d9] mb-3">
                <option>10 (all)</option>
              </select>
              
              <p className="font-['Inter:Regular',sans-serif] font-normal text-[10px] text-black mb-2">Organism</p>
              <div className="bg-white h-[21px] rounded-[5px] w-[142px] border border-[#d9d9d9]" />
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>

        {/* Display Options */}
        <div className="bg-[#d9d9d9] h-[144px] rounded-[10px]">
          <div className="h-[144px] overflow-clip relative rounded-[inherit] w-[214px]">
            <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[12px] not-italic text-[12px] text-black text-nowrap top-[14px] whitespace-pre">Display Options</p>
            
            <div className="absolute bg-white h-[107px] left-0 overflow-clip top-[37px] w-[214px]">
              <div className="flex items-center gap-2 px-2 py-1">
                <div className="bg-[#d9d9d9] h-[15px] w-[16px]" />
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-black">{`Show  descriptions`}</p>
              </div>
              <div className="flex items-center gap-2 px-2 py-1">
                <div className="bg-[#d9d9d9] h-[15px] w-[16px]" />
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-black">{`Show  scores`}</p>
              </div>
              <div className="flex items-center gap-2 px-2 py-1">
                <div className="bg-[#d9d9d9] h-[15px] w-[16px]" />
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-black">Show E-Values</p>
              </div>
              <div className="flex items-center gap-2 px-2 py-1">
                <div className="bg-[#d9d9d9] h-[15px] w-[16px]" />
                <p className="font-['Inter:Regular',sans-serif] font-normal text-[12px] text-black">Color by taxonomy</p>
              </div>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>

        {/* Quick Actions */}
        <div className="bg-[#d9d9d9] h-[144px] rounded-[10px]">
          <div className="font-['Inter:Regular',sans-serif] font-normal h-[144px] leading-[normal] not-italic overflow-clip relative rounded-[inherit] text-[12px] text-black w-[214px]">
            <p className="absolute left-[12px] top-[14px] w-[89px]">Quick actions</p>
            
            <div className="absolute bg-white h-[107px] left-0 overflow-clip text-nowrap top-[37px] w-[214px] whitespace-pre">
              <p className="absolute left-[14px] top-[12px]">Phylogenetic tree</p>
              <p className="absolute left-[14px] top-[36px]">Multiple alignment</p>
              <p className="absolute left-[14px] top-[60px]">Download CSV</p>
              <p className="absolute left-[14px] top-[84px]">Download FASTA</p>
            </div>
          </div>
          <div aria-hidden="true" className="absolute border border-[rgba(0,0,0,0.5)] border-solid inset-0 pointer-events-none rounded-[10px]" />
        </div>
      </div>

      {/* Main Content Area */}
      <div className="absolute left-[254px] right-[16px] top-[258px]">
        {/* Tabs */}
        <div className="bg-white border border-slate-300 rounded-lg overflow-clip">
          <div className="flex border-b border-slate-300">
            <button
              onClick={() => setCurrentTab('descriptions')}
              className={`px-6 py-3 font-['Inter:Regular',sans-serif] text-[14px] ${currentTab === 'descriptions' ? 'bg-neutral-100' : 'bg-white'}`}
            >
              Descriptions
            </button>
            <button
              onClick={() => setCurrentTab('graphic')}
              className={`px-6 py-3 font-['Inter:Regular',sans-serif] text-[14px] ${currentTab === 'graphic' ? 'bg-neutral-100' : 'bg-white'}`}
            >
              Graphic View
            </button>
            <button
              onClick={() => setCurrentTab('alignments')}
              className={`px-6 py-3 font-['Inter:Regular',sans-serif] text-[14px] ${currentTab === 'alignments' ? 'bg-neutral-100' : 'bg-white'}`}
            >
              Alignments
            </button>
            <button
              onClick={() => setCurrentTab('taxonomy')}
              className={`px-6 py-3 font-['Inter:Regular',sans-serif] text-[14px] ${currentTab === 'taxonomy' ? 'bg-neutral-100' : 'bg-white'}`}
            >
              Taxonomy
            </button>
          </div>

          {currentTab === 'graphic' && (
            <div className="p-6">
              {/* Alignment Coverage Section */}
              <div className="bg-white rounded-lg border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-['Inter:Bold',sans-serif] font-bold text-[16px] text-black">Alignment Coverage View</h3>
                  
                  <div className="flex gap-2">
                    <button className="bg-[rgba(245,245,245,0.5)] h-[29px] rounded-[10px] px-4 border border-[rgba(0,0,0,0.5)]">
                      <p className="font-['Inter:Regular',sans-serif] text-[12px] text-black">Select All</p>
                    </button>
                    <button className="bg-[rgba(245,245,245,0.5)] h-[29px] rounded-[10px] px-4 border border-[rgba(0,0,0,0.5)]">
                      <p className="font-['Inter:Regular',sans-serif] text-[12px] text-black">Deselect</p>
                    </button>
                    <button className="bg-[rgba(245,245,245,0.5)] h-[29px] rounded-[10px] px-4 border border-[rgba(0,0,0,0.5)]">
                      <p className="font-['Inter:Regular',sans-serif] text-[12px] text-black">Export</p>
                    </button>
                  </div>
                </div>

                {/* Query Sequence Info */}
                <div className="bg-neutral-100 h-[63px] overflow-clip rounded-[10px] mb-6">
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] px-[35px] pt-3 text-[12px] text-black">Query Sequence</p>
                  <p className="font-['Inter:Regular',sans-serif] font-normal px-[35px] text-[12px] text-black">
                    lcl|Query_8802401 | Length: 87 amino acids
                  </p>
                </div>

                {/* Score Legend */}
                <div className="bg-neutral-100 h-[63px] overflow-clip rounded-[10px] mb-6">
                  <p className="font-['Inter:Bold',sans-serif] font-bold leading-[normal] px-[35px] pt-3 text-[12px] text-black">Score Legends (bits)</p>
                  <div className="flex gap-6 px-[35px] pt-2 text-[12px]">
                    <div className="flex items-center gap-2">
                      <div className="bg-[#d9d9d9] h-[11px] w-[21px]" />
                      <span>≥ 200 (Excellent)</span>
                    </div>
                    <span>80-200 Very Good</span>
                    <span>50-80 Good</span>
                    <span>40-50 Fair</span>
                    <span>{`<40 Weak`}</span>
                    <span>No alignment</span>
                  </div>
                </div>

                {/* Scale */}
                <div className="relative h-[40px] mb-4">
                  <div className="flex justify-between text-[10px] text-slate-600 mb-1">
                    <span>0</span>
                    <span>50</span>
                    <span>100</span>
                    <span>150</span>
                    <span>200</span>
                    <span>253</span>
                  </div>
                  <div className="h-[2px] bg-slate-300" />
                </div>

                {/* Alignments */}
                <div className="space-y-4">
                  <p className="font-['Inter:Semi_Bold',sans-serif] font-semibold text-[12px]">
                    150 alignments found | Click to view detail
                    <span className="float-right">
                      <a href="#" className="text-blue-600">View all descriptions</a>
                      {' | '}
                      <a href="#" className="text-blue-600">View all 468 bits ›</a>
                    </span>
                  </p>

                  {mockResults.map((result, index) => (
                    <div key={index} className="border-b border-slate-200 pb-3">
                      <div className="flex items-center justify-between mb-2">
                        <p className="font-['Inter:Semi_Bold',sans-serif] text-[12px]">
                          {result.name} | {result.id}
                        </p>
                        <p className="font-['Inter:Regular',sans-serif] text-[12px] text-slate-600">
                          Evalue: {result.evalue}
                        </p>
                      </div>
                      
                      {/* Coverage bar */}
                      <div className="relative h-[20px] bg-slate-100 rounded">
                        <div className="absolute bg-black h-full rounded" style={{ left: '0%', width: '100%' }} />
                        <div className="absolute inset-0 flex items-center px-2 text-[10px] text-white">
                          <span>Query: 1-253</span>
                          <span className="ml-auto">Identity: {result.identity}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
