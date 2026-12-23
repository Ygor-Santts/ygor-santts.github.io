// Demonstração da busca: abas acessíveis pelo teclado e troca de perfil.
{
  const tabs = [...document.querySelectorAll('[role=tab]')]
  const res = JSON.parse(document.getElementById('res').textContent)
  const show = (n, focus) => {
    tabs.forEach((tab, i) => {
      tab.setAttribute('aria-selected', i === n)
      tab.tabIndex = i === n ? 0 : -1
      document.getElementById(`pane${i}`).hidden = i !== n
    })
    if (focus) tabs[n].focus()
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i))
    tab.addEventListener('keydown', (e) => {
      const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key]
      if (to === undefined) return
      e.preventDefault()
      show((to + tabs.length) % tabs.length, true)
    })
  })
  const who = [...document.querySelectorAll('[data-who]')]
  who.forEach((b) => b.addEventListener('click', () => {
    who.forEach((x) => x.setAttribute('aria-pressed', x === b))
    const [title, text, json] = res[b.dataset.who]
    const pane = document.getElementById('pane3')
    pane.querySelector('h3').textContent = title
    pane.querySelector('p').textContent = text
    pane.querySelector('code').innerHTML = json // texto fixo, gerado em build.mjs
    show(3)
  }))
}
