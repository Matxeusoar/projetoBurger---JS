const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const mapAll = document.querySelector('.map-all')
const sumAll = document.querySelector('.sum-all')
const filterAll = document.querySelector('.filter-all')

function formatCurrency(value) {
    const newValue = value.toLocaleString('pt-BR', {style: 'currency',currency: 'BRL',})
    return newValue
}

function showAll(productsArray) {
            let myLi = ''

            productsArray.forEach(product => {
                myLi += `
        <li>
            <img src=${product.src}>
            <p>${product.name}</p>
            <p class="item-price">${formatCurrency(product.price)}</p>
        </li>   
    `
            })
            list.innerHTML = myLi
        }

function mapAllIntems() {
            const newPrices = menuOptions.map((product) => ({
                ...product,
                price: product.price * 0.9,
            }))
            showAll(newPrices)
        }

function sumAllintems() {
            const totalValue = menuOptions.reduce((acc, product) => acc + product.price, 0)

            list.innerHTML = `
    <li>
        <p>O valor Total dos Itens é ${formatCurrency(totalValue)}</p>
    </li>
`
        }

function FilterAllIntems() {
            const filterJustVegan = menuOptions.filter((product) => product.vegan === true)

            showAll(filterJustVegan)
        }


buttonShowAll.addEventListener('click', () => showAll(menuOptions))
mapAll.addEventListener('click', mapAllIntems)
sumAll.addEventListener('click', sumAllintems)
filterAll.addEventListener('click', FilterAllIntems)