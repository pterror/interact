/**
 * Every word the settings panel shows of its own, in English. The panel takes a `strings` option holding any of these
 * to replace; the rest stay English. A string that holds a value is a function of it. The bindings themselves are
 * shown by the inputs (keybinds' rebindKeys() and the others), with their own `strings`.
 */
declare const defaultStrings: Readonly<{
    add: (/** @type {string} */ input: string) => string;
    alreadyBound: (/** @type {string} */ label: string) => string;
    cancel: "Cancel";
    done: "Done";
    hold: "Hold";
    invert: "Invert";
    other: "Other";
    release: "Release";
    remove: "Remove";
    replace: "Replace";
    reset: "Reset";
    resetAll: "Reset all";
    steps: "Steps";
    stepsSoFar: (/** @type {string} */ steps: string) => string;
    tap: "Tap";
}>;
export type Strings = {
    -readonly [K in keyof typeof defaultStrings]: (typeof defaultStrings)[K] extends string ? string : (typeof defaultStrings)[K];
};
export type StringsOption = Readonly<Partial<Strings>> | undefined;
/** @typedef {{ -readonly [K in keyof typeof defaultStrings]: (typeof defaultStrings)[K] extends string ? string : (typeof defaultStrings)[K] }} Strings */
/**
 * The words to replace, by name
 * @typedef {Readonly<Partial<Strings>> | undefined} StringsOption
 */
/**
 * The strings an option asks for
 * @param {StringsOption} [strings] - Any strings to replace
 * @returns {Strings} Them, with English for the rest
 */
declare function withStrings(strings?: StringsOption): Strings;
export { defaultStrings, withStrings };
