const main = document.getElementById('main')

const products = Array.from(
  main.firstElementChild.firstElementChild.nextElementSibling.firstElementChild
    .firstElementChild.nextElementSibling.children
)

const cart =
  main.firstElementChild.firstElementChild.nextElementSibling.lastElementChild
    .firstElementChild.nextElementSibling

products.forEach(product => {
  product.addEventListener('click', () => {
    const div = document.createElement('div')
    const productName = document.createElement('h3')
    const price = document.createElement('small')

    productName.innerText =
      product.firstElementChild.nextElementSibling.firstElementChild.firstElementChild.innerText

    price.innerText =
      product.firstElementChild.nextElementSibling.firstElementChild.firstElementChild.nextElementSibling.innerText

    div.classList.add(
      'bg-blue-900/80',
      'flex',
      'flex-col',
      'p-5',
      'rounded-2xl',
      'px-6',
      'gap-0',
      'shadow-xl',
      'tracking-wider',
      'pt-6'
    )

    cart.classList.add('flex', 'flex-col', 'gap-5', 'mt-5')

    productName.classList.add('font-bold', 'text-4xl', 'text-white')

    price.classList.add('text-lg', 'pl-1', 'text-white', 'tracking-wider')

    div.append(productName)
    div.append(price)
    cart.append(div)
  })
})
