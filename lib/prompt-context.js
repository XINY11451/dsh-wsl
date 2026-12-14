/**
 * Which Session one prompt assembly belongs to.
 *
 * DSH 0.3's `AssembleContext` carries `context.session` (the Session receiving
 * system updates) and no longer carries an Agent. Older releases passed
 * `context.agent` instead. Read the current shape first and keep the old one so
 * a host on either side of that change still routes terminal history to the
 * right conversation; an assembly with neither yields '' rather than throwing.
 *
 * @param {object} context - `AssembleContext` from `system-prompt/assemble` or a prompt-context text callback.
 * @returns {string} the Session id, or '' when the assembly has none.
 */
export function promptSessionId(context) {
  return String(
    context?.session?.id
      ?? context?.agent?.session?.id
      ?? context?.agent?.id
      ?? '',
  )
}
