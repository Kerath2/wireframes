import { useState } from 'react';
import imgCleanShot20251020At1527011 from "figma:asset/f307d2206a2e8fef226477808272567d3a55529f.png";
import imgCleanShot20251020At1541291 from "figma:asset/ba8ebc445099a53a0f5a0d3f97c6064ff0c837d5.png";
import imgInformation3 from "figma:asset/e677da0a00bcc96cdb28a9c806ab4735fdab72c8.png";
import imgDownArrow1 from "figma:asset/bcedc4b2b7d51499b885be3cbd4a2cfde3b64ad1.png";

interface BlastSearchFormProps {
  onStartSearch: (data: any) => void;
}

export function BlastSearchForm({ onStartSearch }: BlastSearchFormProps) {
  const [selectedExample, setSelectedExample] = useState<string>('scratch');
  const [sequence, setSequence] = useState('');
  const [searchTitle, setSearchTitle] = useState('');
  const [database, setDatabase] = useState('clustered');
  const [algorithm, setAlgorithm] = useState('blastp');
  const [organism, setOrganism] = useState('');
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  
  const [maxTargetSeqs, setMaxTargetSeqs] = useState('100');
  const [expectThreshold, setExpectThreshold] = useState('10');
  const [wordSize, setWordSize] = useState('3');

  const examples = {
    scratch: { name: 'Start from scratch', sequence: '' },
    spike: { 
      name: 'Protein Spike (SARS-CoV-2)', 
      sequence: 'MFVFLVLLPLVSSQCVNLTTRTQLPPAYTNSFTRGVYYPDKVFRSSVLHSTQDLFLPFFSNVTWFHAIHVSGTNGTKRFDNPVLPFNDGVYFASTEKSNIIRGWIFGTTLDSKTQSLLIVNNATNVVIKVCEFQFCNDPFLGVYYHKNNKSWMESEFRVYSSANNCTFEYVSQPFLMDLEGKQGNFKNLREFVFKNIDGYFKIYSKHTPINLVRDLPQGFSALEPLVDLPIGINITRFQTLLALHRSYLTPGDSSSGWTAGAAAYYVGYLQPRTFLLKYNENGTITDAVDCALDPLSETKCTLKSFTVEKGIYQTSNFRVQPTESIVRFPNITNLCPFGEVFNATRFASVYAWNRKRISNCVADYSVLYNSASFSTFKCYGVSPTKLNDLCFTNVYADSFVIRGDEVRQIAPGQTGKIADYNYKLPDDFTGCVIAWNSNNLDSKVGGNYNYLYRLFRKSNLKPFERDISTEIYQAGSTPCNGVEGFNCYFPLQSYGFQPTNGVGYQPYRVVVLSFELLHAPATVCGPKKSTNLVKNKCVNFNFNGLTGTGVLTESNKKFLPFQQFGRDIADTTDAVRDPQTLEILDITPCSFGGVSVITPGTNTSNQVAVLYQDVNCTEVPVAIHADQLTPTWRVYSTGSNVFQTRAGCLIGAEHVNNSYECDIPIGAGICASYQTQTNSPRRARSVASQSIIAYTMSLGAENSVAYSNNSIAIPTNFTISVTTEILPVSMTKTSVDCTMYICGDSTECSNLLLQYGSFCTQLNRALTGIAVEQDKNTQEVFAQVKQIYKTPPIKDFGGFNFSQILPDPSKPSKRSFIEDLLFNKVTLADAGFIKQYGDCLGDIAARDLICAQKFNGLTVLPPLLTDEMIAQYTSALLAGTITSGWTFGAGAALQIPFAMQMAYRFNGIGVTQNVLYENQKLIANQFNSAIGKIQDSLSSTASALGKLQDVVNQNAQALNTLVKQLSSNFGAISSVLNDILSRLDKVEAEVQIDRLITGRLQSLQTYVTQQLIRAAEIRASANLAATKMSECVLGQSKRVDFCGKGYHLMSFPQSAPHGVVFLHVTYVPAQEKNFTTAPAICHDGKAHFPREGVFVSNGTHWFVTQRNFYEPQIITTDNTFVSGNCDVVIGIVNNTVYDPLQPELDSFKEELDKYFKNHTSPDVDLGDISGINASVVNIQKEIDRLNEVAKNLNESLIDLQELGKYEQYIKWPWYIWLGFIAGLIAIVMVTIMLCCMTSCCSCLKGCCSCGSCCKFDEDDSEPVLKGVKLHYT'
    },
    hemoglobin: { 
      name: 'Hemoglobin', 
      sequence: 'MVHLTPEEKSAVTALWGKVNVDEVGGEALGRLLVVYPWTQRFFESFGDLSTPDAVMGNPKVKAHGKKVLGAFSDGLAHLDNLKGTFATLSELHCDKLHVDPENFRLLGNVLVCVLAHHFGKEFTPPVQAAYQKVVAGVANALAHKYH'
    },
    insulin: { 
      name: 'Human Insulin', 
      sequence: 'MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKTRREAEDLQVGQVELGGGPGAGSLQPLALEGSLQKR'
    },
  };

  const handleExampleClick = (example: string) => {
    setSelectedExample(example);
    const exampleData = examples[example as keyof typeof examples];
    setSequence(exampleData.sequence);
    if (example === 'spike') {
      setSearchTitle('Example: Omicron Analysis Variant');
    }
  };

  const handleStartBlast = () => {
    onStartSearch({
      sequence,
      searchTitle,
      database,
      algorithm,
      organism,
      maxTargetSeqs,
      expectThreshold,
      wordSize,
    });
  };

  const handleReset = () => {
    setSequence('');
    setSearchTitle('');
    setSelectedExample('scratch');
    setOrganism('');
  };

  const detectedLength = sequence.replace(/\s/g, '').length;

  return (
    <div className="bg-white relative w-full min-h-screen">
      {/* Sidebar */}
      <div className="absolute bg-[#d9d9d9] h-full left-0 overflow-clip top-[94px] w-[226px] pb-[94px]">
        <div className="absolute bg-[#f6f6f6] h-[100px] left-[16px] overflow-clip rounded-[10px] top-[38px] w-[193px]">
          <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[70px] leading-[normal] left-[11px] not-italic text-[12px] text-black top-[17px] w-[173px]">
            <p className="font-['Inter:Bold',sans-serif] font-bold mb-0">Quick tip</p>
            <p className="mb-0">Start by selecting a predefined example to see how BLASTP works with protein sequences.</p>
          </div>
        </div>

        <div className="absolute bg-[#f6f6f6] h-[100px] left-[16px] overflow-clip rounded-[10px] top-[170px] w-[193px]">
          <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[70px] leading-[normal] left-[11px] not-italic text-[12px] text-black top-[17px] w-[173px]">
            <p className="font-['Inter:Bold',sans-serif] font-bold mb-0">What is BLASTP?</p>
            <p>BLASTP compares your amino acid sequence against protein databases to find homologs and conserved domains.</p>
          </div>
        </div>

        <div className="absolute bg-[#f6f6f6] h-[100px] left-[17px] overflow-clip rounded-[10px] top-[299px] w-[193px]">
          <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[70px] leading-[normal] left-[10px] not-italic text-[12px] text-black top-[8px] w-[173px]">
            <p className="font-['Inter:Bold',sans-serif] font-bold mb-0">Common Parameters</p>
            <p className="mb-0">BLOSUM62 Matrix: Standard matrix for detecting similarity between moderately divergent proteins.</p>
            <p>E-value: Probability of finding a match by chance. Lower values = higher significance.</p>
          </div>
        </div>

        <div className="absolute bg-[#f6f6f6] h-[100px] left-[16px] overflow-clip rounded-[10px] top-[439px] w-[193px]">
          <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[70px] leading-[normal] left-[11px] not-italic text-[12px] text-black top-[17px] w-[173px]">
            <p className="font-['Inter:Bold',sans-serif] font-bold mb-0">Better practices</p>
            <p>For human protein searches, use RefSeq Select proteins. For evolutionary searches, use the nr database.</p>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="absolute bg-[#d9d9d9] h-[93px] left-0 overflow-clip top-0 w-full">
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[30px] text-black text-nowrap top-[18px] whitespace-pre">BLASTP - Protein Search</p>
        <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[44px] not-italic text-[20px] text-black text-nowrap top-[54px] whitespace-pre">Basic  Local Alignment Search Tool for protein secuences</p>
      </div>

      {/* Main Content */}
      <div className="absolute left-[226px] right-0 top-[94px] pb-20">
        {/* Example Buttons */}
        <div className="absolute left-[24px] top-[34px] flex gap-2">
          <button
            onClick={() => handleExampleClick('scratch')}
            className={`${selectedExample === 'scratch' ? 'bg-[#d9d9d9]' : 'bg-neutral-100'} box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[20px]`}
          >
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[12px] text-black text-nowrap whitespace-pre">Start from scratch</p>
          </button>
          <button
            onClick={() => handleExampleClick('spike')}
            className={`${selectedExample === 'spike' ? 'bg-[#d9d9d9]' : 'bg-neutral-100'} box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[20px]`}
          >
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[12px] text-black text-nowrap whitespace-pre">Protein Spike (SARS-CoV-2)</p>
          </button>
          <button
            onClick={() => handleExampleClick('hemoglobin')}
            className={`${selectedExample === 'hemoglobin' ? 'bg-[#d9d9d9]' : 'bg-neutral-100'} box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[20px]`}
          >
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[12px] text-black text-nowrap whitespace-pre"> Hemoglobin</p>
          </button>
          <button
            onClick={() => handleExampleClick('insulin')}
            className={`${selectedExample === 'insulin' ? 'bg-[#d9d9d9]' : 'bg-neutral-100'} box-border content-stretch flex flex-col gap-[10px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[20px]`}
          >
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[12px] text-black text-nowrap whitespace-pre">Human Insulin</p>
          </button>
        </div>

        {/* Saved Configurations */}
        <div className="absolute bg-neutral-100 h-[90px] left-[24px] overflow-clip rounded-[5px] top-[109px] w-[798px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[34px] leading-[normal] left-[25px] not-italic text-[16px] text-black top-[11px] w-[248px]">Saved configurations</p>
          
          <div className="absolute bg-[#d9d9d9] box-border content-stretch flex flex-col gap-[10px] items-center justify-center left-[25px] overflow-clip px-[14px] py-[12px] rounded-[5px] top-[45px]">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre"> Viral Protein Analysis</p>
          </div>

          <div className="absolute bg-[rgba(217,217,217,0.85)] box-border content-stretch flex flex-col gap-[10px] items-center justify-center left-[187px] overflow-clip px-[14px] py-[12px] rounded-[5px] top-[45px]">
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic relative shrink-0 text-[12px] text-black text-nowrap whitespace-pre">Human Proteins</p>
          </div>

          <div className="absolute bg-[rgba(217,217,217,0.85)] box-border content-stretch flex flex-col gap-[10px] items-center justify-center left-[659px] overflow-clip px-[14px] py-[12px] rounded-[5px] top-[11px] w-[107px]">
            <p className="font-['Inter:Regular',sans-serif] font-normal h-[19px] leading-[normal] not-italic relative shrink-0 text-[12px] text-black w-full">Save current</p>
          </div>
        </div>

        {/* Protein Sequence */}
        <div className="absolute bg-neutral-100 h-[289px] left-[24px] overflow-clip rounded-[5px] top-[224px] w-[798px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[normal] left-[25px] not-italic text-[16px] text-black top-[11px] w-[248px]">Protein Sequence</p>
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[31px] leading-[normal] left-[25px] not-italic text-[12px] text-black top-[33px] w-[376px]">
            Paste your sequence (FASTA format or accession number)
          </p>

          <textarea
            value={sequence}
            onChange={(e) => setSequence(e.target.value)}
            placeholder="MALWMRLLPLLALLALWGPDPAAAFVNQHLCGSHLVEALYLVCGERGFFYTPKTRREAEDLQVGQVELGGGPGAGSLQPLALEGSLQKR"
            className="absolute bg-white h-[112px] left-[25px] rounded-[10px] top-[64px] w-[746px] p-3 font-['Inter:Regular',sans-serif] text-[12px] resize-none border border-[#d9d9d9]"
          />

          <div className="absolute h-[17px] left-[748px] top-[155px] w-[16px]">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1527011} />
          </div>

          {detectedLength > 0 && (
            <p className="absolute font-['Inria_Sans:Regular','Noto_Sans:Regular',sans-serif] h-[21px] leading-[normal] left-[28px] text-[12px] text-black top-[182px] w-[376px]">
              ✓ Detected length: {detectedLength} amino acids
            </p>
          )}

          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[34px] leading-[normal] left-[32px] not-italic text-[16px] text-black top-[210px] w-[248px]">Search Tittle</p>

          <input
            type="text"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
            placeholder="Example: Omicron Analysis Variant"
            className="absolute bg-white h-[40px] left-[28px] rounded-[10px] top-[234px] w-[746px] px-3 font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9]"
          />
        </div>

        {/* Simple Configuration */}
        <div className="absolute bg-neutral-100 h-[128px] left-[24px] overflow-clip rounded-[5px] top-[526px] w-[798px]">
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[34px] leading-[normal] left-[25px] not-italic text-[16px] text-black top-[11px] w-[248px]">Simple configuration</p>

          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[30px] not-italic text-[12px] text-black top-[40px] w-[200px]">Database</p>
          <div className="absolute left-[90px] size-[20px] top-[39px]">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgInformation3} />
          </div>

          <select
            value={database}
            onChange={(e) => setDatabase(e.target.value)}
            className="absolute bg-white h-[24px] left-[25px] rounded-[10px] top-[60px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none"
          >
            <option value="clustered">ClusteredNR (Recommended)</option>
            <option value="nr">Non-redundant (nr)</option>
            <option value="refseq">RefSeq Proteins</option>
          </select>
          <div className="absolute h-[24px] left-[218px] top-[62px] w-[26px] pointer-events-none">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
          </div>

          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[294px] not-italic text-[12px] text-black top-[40px] w-[200px]">Algorithm</p>
          <div className="absolute left-[359px] size-[20px] top-[39px]">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgInformation3} />
          </div>

          <select
            value={algorithm}
            onChange={(e) => setAlgorithm(e.target.value)}
            className="absolute bg-white h-[24px] left-[289px] rounded-[10px] top-[60px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none"
          >
            <option value="blastp">BLASTP (Standard)</option>
            <option value="psi-blast">PSI-BLAST</option>
            <option value="phi-blast">PHI-BLAST</option>
          </select>
          <div className="absolute h-[24px] left-[482px] top-[62px] w-[26px] pointer-events-none">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
          </div>

          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[567px] not-italic text-[12px] text-black top-[39px] w-[200px]">
            <span>Organism </span>
            <span className="text-[rgba(0,0,0,0.43)]">(optional)</span>
          </p>
          <div className="absolute left-[685px] size-[20px] top-[39px]">
            <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgInformation3} />
          </div>

          <input
            type="text"
            value={organism}
            onChange={(e) => setOrganism(e.target.value)}
            placeholder="e.g., Homosapiens"
            className="absolute bg-white h-[27px] left-[567px] rounded-[10px] top-[60px] w-[216px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] placeholder:text-[rgba(0,0,0,0.3)]"
          />
        </div>

        {/* Advanced Configuration */}
        <div className="absolute bg-neutral-100 left-[24px] overflow-clip rounded-[5px] top-[679px] w-[798px]" style={{ height: isAdvancedOpen ? '365px' : '60px' }}>
          <button
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className="absolute flex items-center justify-center left-[741px] size-[43px] top-px"
          >
            <div className={`flex-none transition-transform ${isAdvancedOpen ? '' : 'rotate-180'}`}>
              <div className="relative size-[43px]">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgDownArrow1} />
              </div>
            </div>
          </button>

          <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[34px] leading-[normal] left-[28px] not-italic text-[16px] text-black top-[11px] w-[248px]">
            <span>Advance configuration </span>
            <span className="text-[rgba(0,0,0,0.49)]">(optional)</span>
          </p>

          {isAdvancedOpen && (
            <>
              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[44px] not-italic text-[12px] text-black top-[53px] w-[200px]">Max target sequences</p>
              <div className="absolute left-[173px] size-[20px] top-[53px]">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgInformation3} />
              </div>
              <input
                type="text"
                value={maxTargetSeqs}
                onChange={(e) => setMaxTargetSeqs(e.target.value)}
                className="absolute bg-white h-[27px] left-[44px] rounded-[10px] top-[74px] w-[216px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9]"
              />

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[303px] not-italic text-[12px] text-black top-[53px] w-[200px]">Expect threshold (E-value)</p>
              <div className="absolute left-[461px] size-[20px] top-[52px]">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgInformation3} />
              </div>
              <input
                type="text"
                value={expectThreshold}
                onChange={(e) => setExpectThreshold(e.target.value)}
                className="absolute bg-white h-[27px] left-[303px] rounded-[10px] top-[74px] w-[216px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9]"
              />

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[567px] not-italic text-[12px] text-black top-[52px] w-[200px]">Word size</p>
              <select
                value={wordSize}
                onChange={(e) => setWordSize(e.target.value)}
                className="absolute bg-white h-[24px] left-[562px] rounded-[10px] top-[72px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none"
              >
                <option value="2">2</option>
                <option value="3">3</option>
                <option value="6">6</option>
              </select>
              <div className="absolute h-[24px] left-[755px] top-[74px] w-[26px] pointer-events-none">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
              </div>

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[47px] not-italic text-[12px] text-black top-[139px] w-[200px]">Substitution matrix (R2, R14)</p>
              <select className="absolute bg-white h-[24px] left-[42px] rounded-[10px] top-[159px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none">
                <option>BLOSUM62</option>
                <option>BLOSUM45</option>
                <option>BLOSUM80</option>
              </select>
              <div className="absolute h-[24px] left-[235px] top-[161px] w-[26px] pointer-events-none">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
              </div>

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[305px] not-italic text-[12px] text-black top-[143px] w-[200px]">Gap Cost</p>
              <select className="absolute bg-white h-[24px] left-[300px] rounded-[10px] top-[163px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none">
                <option>Existence: 11 Extension: 1</option>
                <option>Existence: 10 Extension: 1</option>
              </select>
              <div className="absolute h-[24px] left-[493px] top-[165px] w-[26px] pointer-events-none">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
              </div>

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[572px] not-italic text-[12px] text-black top-[145px] w-[200px]">Low complexity filter</p>
              <select className="absolute bg-white h-[24px] left-[567px] rounded-[10px] top-[165px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none">
                <option>Enabled Recommended</option>
                <option>Disabled</option>
              </select>
              <div className="absolute h-[24px] left-[760px] top-[167px] w-[26px] pointer-events-none">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
              </div>

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[46px] not-italic text-[12px] text-black top-[241px] w-[200px]">Compositional adjustments</p>
              <select className="absolute bg-white h-[24px] left-[41px] rounded-[10px] top-[261px] w-[219px] px-[11px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none">
                <option>Conditional compositional score</option>
              </select>
              <div className="absolute h-[24px] left-[234px] top-[263px] w-[26px] pointer-events-none">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
              </div>

              <p className="absolute font-['Inter:Regular',sans-serif] font-normal h-[20px] leading-[normal] left-[310px] not-italic text-[12px] text-black top-[241px] w-[200px]">Mask for low-complexity regions</p>
              <select className="absolute bg-white h-[24px] left-[305px] rounded-[10px] top-[261px] w-[219px] px-[4px] font-['Inter:Regular',sans-serif] text-[12px] border border-[#d9d9d9] appearance-none">
                <option>SEG (recommended for proteins)</option>
              </select>
              <div className="absolute h-[24px] left-[498px] top-[263px] w-[26px] pointer-events-none">
                <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgCleanShot20251020At1541291} />
              </div>
            </>
          )}
        </div>

        {/* Action Buttons */}
        <div className="absolute left-[24px] top-[1116px] flex gap-4">
          <button
            onClick={handleReset}
            className="bg-neutral-100 box-border content-stretch flex flex-col gap-[10px] h-[57px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[10px] w-[152px]"
          >
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[16px] text-black text-nowrap whitespace-pre">Reset</p>
          </button>

          <button
            onClick={handleStartBlast}
            disabled={!sequence.trim()}
            className="bg-[#d9d9d9] box-border content-stretch flex flex-col gap-[10px] h-[57px] items-center justify-center overflow-clip px-[14px] py-[12px] rounded-[10px] w-[152px] disabled:opacity-50"
          >
            <p className="font-['Inter:Regular',sans-serif] font-normal leading-[normal] not-italic text-[16px] text-black text-nowrap whitespace-pre">Start BLAST</p>
          </button>
        </div>
      </div>
    </div>
  );
}
