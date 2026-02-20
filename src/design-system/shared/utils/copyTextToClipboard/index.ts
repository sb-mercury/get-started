export const copyAsyncTextToClipboard = async (textPromise: Promise<string>) => {
  if (!navigator?.clipboard) {
    throw new Error('Clipboard API is not available — must be in a secure context.')
  }

  try {
    const clipboardItem = new ClipboardItem({
      'text/plain': textPromise.then(
        value => new Blob([value], {type: 'text/plain'}),
      ),
    })

    await navigator.clipboard.write([clipboardItem])
  } catch {
    try {
      const text = await textPromise
      await navigator.clipboard.writeText(text)
    } catch (writeTextError: unknown) {
      throw new Error('Failed to copy text to clipboard', {
        cause: writeTextError,
      })
    }
  }
}

export const copyTextToClipboard = async (text: string) => {
  return copyAsyncTextToClipboard(Promise.resolve(text))
}
