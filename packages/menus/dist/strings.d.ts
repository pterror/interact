/**
 * Every word the menus show, in English. Each menu takes a `strings` option holding any of these to replace; the rest
 * stay English.
 */
declare const defaultStrings: Readonly<{
    actions: "Actions";
    commands: "Commands";
    other: "Other";
    typeCommand: "Type a command";
}>;
export type Strings = {
    -readonly [K in keyof typeof defaultStrings]: string;
};
export type StringsOption = Readonly<Partial<Strings>> | undefined;
/** @typedef {{ -readonly [K in keyof typeof defaultStrings]: string }} Strings */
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
