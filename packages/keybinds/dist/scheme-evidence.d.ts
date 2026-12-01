/**
 * What a person means by each input in each context, as evidence: each time a scheme's meaning of an input runs, the
 * person's reaction counts for it (they carry on) or against it (Escape, undo). Recent evidence outweighs old: a
 * record's weight halves after `halfLife` more records in the same context. Where it is kept is the app's: a store it
 * reads and writes whole (plain data, so it can be saved anywhere).
 */
export type Kept = Readonly<{
    weight: number;
    at: number;
}>;
export type EvidenceState = Readonly<Record<string, Readonly<{
    clock: number;
    schemes: Readonly<Record<string, Readonly<Record<string, Kept>>>>;
}>>>;
/**
 * Keeps evidence
 * @param {Readonly<{ state: Readonly<{ get: () => EvidenceState, set: (state: EvidenceState) => void }>,
 *   halfLife?: number }>} options - Where it is kept (the app's; it starts as `{}`); and after how many records in a
 *   context an old one weighs half (default 100)
 * @returns {Readonly<{
 *   of: (scheme: string, input: string, context: string) => number,
 *   scheme: (scheme: string, context: string) => number,
 *   record: (scheme: string, input: string, context: string, weight: number) => void,
 * }>} The evidence for a scheme's meaning of an input in a context now (positive for, negative against); the evidence
 *   for a scheme over every input in a context; and recording evidence (1 for, -1 against)
 */
declare function schemeEvidence({ halfLife, state }: Readonly<{
    state: Readonly<{
        get: () => EvidenceState;
        set: (state: EvidenceState) => void;
    }>;
    halfLife?: number;
}>): Readonly<{
    of: (scheme: string, input: string, context: string) => number;
    scheme: (scheme: string, context: string) => number;
    record: (scheme: string, input: string, context: string, weight: number) => void;
}>;
export { schemeEvidence };
