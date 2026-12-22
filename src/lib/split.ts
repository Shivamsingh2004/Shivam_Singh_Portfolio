/**
 * Minimal word splitter (no paid GSAP plugin needed).
 * Wraps every word in <span.w><span.wi>word</span></span> so it can be revealed
 * from behind a mask. Text inside `.grad` spans keeps its gradient by moving the
 * class onto each inner word. Returns the inner spans and a restore function.
 */
export function splitWords(
  el: HTMLElement,
  opts: { chars?: boolean } = {},
): { words: HTMLElement[]; revert: () => void } {
  const original = el.innerHTML
  const label = el.textContent?.replace(/\s+/g, ' ').trim() ?? ''
  const words: HTMLElement[] = []

  const walk = (node: Node, inheritClass: string): void => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const text = child.textContent ?? ''
        const frag = document.createDocumentFragment()
        text.split(/(\s+)/).forEach((part) => {
          if (!part) return
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(' '))
            return
          }
          const outer = document.createElement('span')
          outer.className = 'w'
          outer.setAttribute('aria-hidden', 'true')
          if (opts.chars) {
            // one mask per word, one sliding span per character
            Array.from(part).forEach((ch) => {
              const c = document.createElement('span')
              c.className = `wi ${inheritClass}`.trim()
              c.textContent = ch
              outer.appendChild(c)
              words.push(c)
            })
          } else {
            const inner = document.createElement('span')
            inner.className = `wi ${inheritClass}`.trim()
            inner.textContent = part
            outer.appendChild(inner)
            words.push(inner)
          }
          frag.appendChild(outer)
        })
        node.replaceChild(frag, child)
      } else if (child.nodeType === Node.ELEMENT_NODE) {
        const elChild = child as HTMLElement
        const cls = elChild.classList.contains('grad') ? 'grad' : inheritClass
        if (cls === 'grad') elChild.classList.remove('grad')
        walk(elChild, cls)
      }
    })
  }

  walk(el, '')
  el.setAttribute('aria-label', label)

  return {
    words,
    revert: () => {
      el.innerHTML = original
      el.removeAttribute('aria-label')
    },
  }
}
