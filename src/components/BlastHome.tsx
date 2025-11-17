interface BlastHomeProps {
  onSelectProgram: (program: string) => void;
}

export function BlastHome({ onSelectProgram }: BlastHomeProps) {
  return (
    <div className="bg-white relative w-full min-h-screen">
      {/* Header */}
      <div className="absolute bg-[#d9d9d9] h-[93px] left-0 overflow-clip top-0 w-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[30px] text-black text-nowrap top-[18px] whitespace-pre">
          BLAST
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[20px] text-black text-nowrap top-[54px] whitespace-pre">
          Basic Local Alignment Search Tool
        </p>
      </div>

      {/* Hero Text */}
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal text-center left-0 right-0 text-[24px] text-black top-[130px]">
        Find regions of similarity between biological sequences
      </p>

      {/* Section Title */}
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal text-[18px] text-black left-[44px] top-[200px]">
        Select BLAST Program
      </p>

      {/* Program Cards - Nucleotide BLAST */}
      <div
        onClick={() => onSelectProgram('nucleotide')}
        className="absolute bg-neutral-100 left-[44px] top-[240px] w-[360px] h-[200px] rounded-[10px] cursor-pointer hover:bg-slate-200 transition-colors"
      >
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[20px] text-[18px] text-black">
          Nucleotide BLAST
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[50px] text-[14px] text-black">
          nucleotide → nucleotide
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[80px] w-[320px] text-[12px] text-black leading-[1.5]">
          Search nucleotide databases using a nucleotide query. Compare DNA or RNA sequences.
        </p>
        <div className="absolute bg-[#d9d9d9] left-[20px] bottom-[20px] px-[12px] py-[6px] rounded-[5px]">
          <p className="font-['Inter:Regular',sans-serif] text-[11px] text-black">BLASTN</p>
        </div>
      </div>

      {/* Program Cards - Protein BLAST */}
      <div
        onClick={() => onSelectProgram('protein')}
        className="absolute bg-neutral-100 left-[424px] top-[240px] w-[360px] h-[200px] rounded-[10px] cursor-pointer hover:bg-slate-200 transition-colors"
      >
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[20px] text-[18px] text-black">
          Protein BLAST
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[50px] text-[14px] text-black">
          protein → protein
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[80px] w-[320px] text-[12px] text-black leading-[1.5]">
          Search protein databases using a protein query. Compare amino acid sequences.
        </p>
        <div className="absolute bg-[#d9d9d9] left-[20px] bottom-[20px] px-[12px] py-[6px] rounded-[5px]">
          <p className="font-['Inter:Regular',sans-serif] text-[11px] text-black">BLASTP</p>
        </div>
      </div>

      {/* Program Cards - blastx (disabled) */}
      <div className="absolute bg-neutral-100 left-[804px] top-[240px] w-[360px] h-[200px] rounded-[10px] opacity-50">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[20px] text-[18px] text-black">
          blastx
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[50px] text-[14px] text-black">
          nucleotide → protein
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[80px] w-[320px] text-[12px] text-black leading-[1.5]">
          Search protein databases using a translated nucleotide query.
        </p>
        <div className="absolute bg-slate-300 left-[20px] bottom-[20px] px-[12px] py-[6px] rounded-[5px]">
          <p className="font-['Inter:Regular',sans-serif] text-[11px] text-black">Coming Soon</p>
        </div>
      </div>

      {/* Database Section Title */}
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal text-[18px] text-black left-[44px] top-[470px]">
        Database Search
      </p>

      {/* NUCCORE Database Card */}
      <div className="absolute bg-neutral-100 left-[44px] top-[510px] w-[360px] h-[180px] rounded-[10px] cursor-pointer hover:bg-slate-200 transition-colors">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[20px] text-[18px] text-black">
          NUCCORE Database
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[50px] text-[14px] text-black">
          Nucleotide Database Search
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal left-[20px] top-[80px] w-[320px] text-[12px] text-black leading-[1.5]">
          Search and retrieve nucleotide sequences from GenBank, RefSeq, and other databases.
        </p>
        <div className="absolute bg-[#d9d9d9] left-[20px] bottom-[20px] px-[12px] py-[6px] rounded-[5px]">
          <p className="font-['Inter:Regular',sans-serif] text-[11px] text-black">Available</p>
        </div>
      </div>

      {/* About BLAST */}
      <div className="absolute bg-neutral-100 left-[44px] right-[44px] top-[720px] rounded-[10px] h-[120px]">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal text-[16px] text-black left-[20px] top-[20px]">
          About BLAST
        </p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal text-[12px] text-black leading-[1.5] left-[20px] right-[20px] top-[50px]">
          The Basic Local Alignment Search Tool (BLAST) finds regions of local similarity between sequences.
          The program compares nucleotide or protein sequences to sequence databases and calculates the
          statistical significance of matches. BLAST can be used to infer functional and evolutionary
          relationships between sequences as well as help identify members of gene families.
        </p>
      </div>
    </div>
  );
}
