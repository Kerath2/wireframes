import { useState, useEffect } from 'react';
import imgLoading1 from "figma:asset/edca3f85656344fabf515d0490f79d3e4e07c05a.png";

interface BlastSearchStatusProps {
  searchData: any;
  onCancel: () => void;
  onNewSearch: () => void;
}

export function BlastSearchStatus({ searchData, onCancel, onNewSearch }: BlastSearchStatusProps) {
  const [elapsedTime, setElapsedTime] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime(prev => prev + 1);
      setProgress(prev => Math.min(prev + 3, 95));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const currentDate = new Date();
  const submittedDate = new Date(currentDate.getTime() - elapsedTime * 1000);

  const formatDate = (date: Date) => {
    return date.toLocaleString('en-US', {
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      year: 'numeric',
      hour12: false
    }).replace(',', '');
  };

  return (
    <div className="bg-white relative w-full min-h-screen">
      {/* Header */}
      <div className="absolute bg-[#d9d9d9] h-[93px] left-0 overflow-clip top-0 w-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[30px] text-black text-nowrap top-[18px] whitespace-pre">BLASTP Search Status</p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[20px] text-black text-nowrap top-[54px] whitespace-pre">Request ID: PBLASTU88024</p>
      </div>

      {/* Search Info Card */}
      <div className="absolute bg-neutral-100 h-[220px] left-[66px] overflow-clip rounded-[5px] top-[117px] w-[936px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[34px] leading-[normal] left-[25px] not-italic text-[16px] text-black top-[11px] w-[248px]">
          {searchData?.searchTitle || 'Spike_Protein_Analysis'}
        </p>

        <div className="absolute bg-white box-border content-stretch flex flex-col gap-[10px] h-[27px] items-center justify-center left-[207px] overflow-clip px-[14px] py-[12px] rounded-[10px] top-[11px] w-[73px]">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">BLASTP</p>
        </div>

        <div className="absolute bg-white h-[59px] leading-[normal] left-[25px] not-italic overflow-clip rounded-[10px] text-black top-[58px] w-[177px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[12px] text-[12px] text-nowrap top-[14px] whitespace-pre">Submitted at</p>
          <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] left-[12px] text-[14px] top-[34px] w-[172px]">{formatDate(submittedDate)}</p>
        </div>

        <div className="absolute bg-white h-[59px] leading-[normal] left-[233px] not-italic overflow-clip rounded-[10px] text-black top-[58px] w-[210px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[12px] text-[12px] text-nowrap top-[14px] whitespace-pre">Current time</p>
          <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] left-[12px] text-[14px] top-[34px] w-[172px]">{formatDate(currentDate)}</p>
        </div>

        <div className="absolute bg-white h-[59px] leading-[normal] left-[489px] not-italic overflow-clip rounded-[10px] text-black top-[58px] w-[177px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[12px] text-[12px] text-nowrap top-[14px] whitespace-pre">Time elapsed</p>
          <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] left-[12px] text-[14px] top-[34px] w-[172px]">{formatTime(elapsedTime)}</p>
        </div>

        <div className="absolute bg-white h-[59px] left-[705px] not-italic overflow-clip rounded-[10px] text-black top-[58px] w-[177px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[12px] text-[12px] text-nowrap top-[14px] whitespace-pre">Database</p>
          <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] leading-[normal] left-[12px] text-[14px] top-[34px] w-[172px]">
            <p className="mb-0">ClusteredNR</p>
          </div>
        </div>

        <div className="absolute bg-white h-[59px] left-[25px] not-italic overflow-clip rounded-[10px] text-black top-[139px] w-[177px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[12px] text-[12px] text-nowrap top-[14px] whitespace-pre">Algorithm</p>
          <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] leading-[normal] left-[12px] text-[14px] top-[34px] w-[172px]">
            <p className="mb-0">BLASTP</p>
          </div>
        </div>

        <div className="absolute bg-white h-[59px] leading-[0] left-[233px] not-italic overflow-clip rounded-[10px] text-black top-[139px] w-[177px]">
          <div className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[12px] text-[12px] text-nowrap top-[14px] whitespace-pre">
            <p className="mb-0">Sequence Length</p>
          </div>
          <div className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[34px] leading-[normal] left-[12px] text-[14px] top-[34px] w-[172px]">
            <p className="mb-0">{searchData?.sequence?.replace(/\s/g, '').length || 87} aa</p>
          </div>
        </div>
      </div>

      {/* Progress Card */}
      <div className="absolute bg-neutral-100 h-[331px] left-[74px] overflow-clip rounded-[10px] top-[369px] w-[920px]">
        <div className="absolute font-['Inter:Bold',sans-serif] font-bold h-[34px] leading-[normal] left-[333px] not-italic text-[16px] text-black top-[34px] w-[395px]">
          <p className="mb-0">Analyzing your protein sequence...</p>
        </div>

        <div className="absolute bg-[#d9d9d9] h-[16px] left-[59px] overflow-clip rounded-[30px] top-[201px] w-[826px]">
          <div 
            className="absolute bg-black h-[16px] left-0 rounded-[30px] top-0 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="absolute left-[408px] size-[103px] top-[83px] animate-spin">
          <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgLoading1} />
        </div>

        <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[15px] leading-[normal] left-[333px] not-italic text-[12px] text-black top-[241px] w-[253px]">Please wait while we search the database</p>
        <p className="absolute font-['Inter:Bold',sans-serif] font-bold h-[15px] leading-[normal] left-[360px] not-italic text-[12px] text-black top-[280px] w-[199px]">Estimated time: 30-60 seconds</p>
      </div>

      {/* Action Buttons */}
      <div className="absolute left-[185px] top-[749px] flex gap-4">
        <button
          onClick={onNewSearch}
          className="bg-neutral-100 box-border content-stretch flex flex-col gap-[10px] h-[57px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[10px] w-[209px]"
        >
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">View Recent Results</p>
        </button>

        <button
          onClick={onNewSearch}
          className="bg-neutral-100 box-border content-stretch flex flex-col gap-[10px] h-[57px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[10px] w-[209px]"
        >
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">Start New Search</p>
        </button>

        <button
          onClick={onCancel}
          className="bg-[#d9d9d9] box-border content-stretch flex flex-col gap-[10px] h-[57px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[10px] w-[152px]"
        >
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[16px] text-black text-nowrap whitespace-pre">Cancel Search</p>
        </button>
      </div>
    </div>
  );
}
