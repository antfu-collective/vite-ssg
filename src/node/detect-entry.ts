export function findEntryInHtml(html: string): string | undefined {
  // pick the first script tag of type module as the entry
  // eslint-disable-next-line regexp/no-super-linear-backtracking
  const scriptSrcReg = /<script[^>]*?\ssrc=["'](.+?)["'](?!<)[^>]*>\s*<\/script>/gi
  const scripts = [
    ...html.matchAll(scriptSrcReg),
  ]
  const [, entry] = scripts.find((matchResult) => {
    const [script] = matchResult
    const [, scriptType] = script.match(/\stype=(?:'|")?([^>'"\s]+)/i) || []
    return scriptType === 'module'
  }) || []
  return entry
}
