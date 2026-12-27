(() => {
  const articles = [...document.querySelectorAll('article')]
  function show() {
    const target = document.getElementById(location.hash.slice(1))
    const selected = target?.closest('article') || articles.find(a => a.lang === new URL(location.href).searchParams.get('lang')) || articles[0]
    document.documentElement.lang = selected.lang
    document.title = selected.querySelector('h1').textContent + ' · cuboWorld'
    document.querySelector('.logo').href = selected.querySelector('.game').href
    document.querySelector('footer a').href = '/?lang=' + selected.lang
    for (const article of articles) article.hidden = article !== selected
    for (const a of document.querySelectorAll('nav a')) {
      if (a.lang === selected.lang) a.setAttribute('aria-current','page')
      else a.removeAttribute('aria-current')
    }
    if (target && target !== selected) target.scrollIntoView()
  }
  addEventListener('hashchange', show)
  show()
})()
