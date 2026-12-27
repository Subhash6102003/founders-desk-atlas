import type { VizId } from '../../types/atlas';
import { AlgorithmPlayerLab } from './AlgorithmPlayerLab';
import { MemoryDsLab } from './MemoryDsLab';
import { JavaOopCompilerLab } from './JavaOopCompilerLab';
import { GitBranchingLab } from './GitBranchingLab';
import { Ieee754ExplorerLab } from './Ieee754ExplorerLab';
import { HeapBTreeLab } from './HeapBTreeLab';
import { DsaPatternsLab } from './DsaPatternsLab';
import { DataTypesLab } from './DataTypesLab';
import { SqlPipelineLab } from './SqlPipelineLab';
import { SystemEvolutionLab } from './SystemEvolutionLab';
import { RuntimeCompareLab } from './RuntimeCompareLab';
import { WebRenderingLab } from './WebRenderingLab';
import { KubernetesLab } from './KubernetesLab';
import { KubectlPlaygroundLab } from './KubectlPlaygroundLab';
import { SystemScalingLab } from './SystemScalingLab';
import { DbmsAcidLab } from './DbmsAcidLab';
import { SecurityAuthLab } from './SecurityAuthLab';
import { IdorZeroTrustLab } from './IdorZeroTrustLab';
import { AiAttentionLab } from './AiAttentionLab';
import { UnitEconomicsLab } from './UnitEconomicsLab';
import { DoubleEntryLedgerLab } from './DoubleEntryLedgerLab';
import { ProgramRaidLab } from './ProgramRaidLab';
import { GrowthFunnelLab } from './GrowthFunnelLab';

export function LabRenderer({ vizId }: { vizId: VizId }) {
  switch (vizId) {
    case 'algo-player': return <AlgorithmPlayerLab />;
    case 'memory-ds': return <MemoryDsLab />;
    case 'java-oop-compiler': return <JavaOopCompilerLab />;
    case 'git-branching': return <GitBranchingLab />;
    case 'ieee-754': return <Ieee754ExplorerLab />;
    case 'heap-btree': return <HeapBTreeLab />;
    case 'dsa-patterns': return <DsaPatternsLab />;
    case 'data-types': return <DataTypesLab />;
    case 'sql-pipeline': return <SqlPipelineLab />;
    case 'system-evolution': return <SystemEvolutionLab />;
    case 'runtime-compare': return <RuntimeCompareLab />;
    case 'web-rendering': return <WebRenderingLab />;
    case 'kubernetes': return <KubernetesLab />;
    case 'kubectl-sim': return <KubectlPlaygroundLab />;
    case 'system-scaling': return <SystemScalingLab />;
    case 'dbms-acid': return <DbmsAcidLab />;
    case 'security-auth': return <SecurityAuthLab />;
    case 'idor-zerotrust': return <IdorZeroTrustLab />;
    case 'ai-attention': return <AiAttentionLab />;
    case 'unit-economics': return <UnitEconomicsLab />;
    case 'double-entry': return <DoubleEntryLedgerLab />;
    case 'program-raid': return <ProgramRaidLab />;
    case 'growth-funnel': return <GrowthFunnelLab />;
  }
}
