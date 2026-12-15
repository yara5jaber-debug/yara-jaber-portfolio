import { labExperiments } from '@/lib/lab-data'
import { isVisible, sortExperiments, type Experiment } from '@/lib/lab'

// Local typed data. The async signature is the seam to swap for a database read later; callers stay unchanged.
export async function listExperiments(): Promise<Experiment[]> {
  return sortExperiments(labExperiments.filter(isVisible))
}