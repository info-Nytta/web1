'use scrict'

const nameFilter = document.getElementById('name')
const originFilter = document.getElementById('origin')

getCats()

function deleteValues(){
    nameFilter.value = ''
    originFilter.value = ''
}

function getCats (){
    let url = 'http://localhost:3000/cats'

    const usedFilters = []

    if (nameFilter.value) {
        usedFilters.push(`name=${nameFilter.value}`)
    }
    if (originFilter.value) {
        usedFilters.push(`origin=${originFilter.value}`)
    }

    if (usedFilters.length) {
        url += '?' + usedFilters.join('&')
    }

    fetch(url).then((response) => {
        response.json().then((json) => {
            listCats(json)
        })
    })
}

function listCats(cats) {
    const tbody = document.getElementById('cats-table-body')
    tbody.innerHTML=''

    // sima foreach
    for (const item of cats) {
        // Destructuring
        const { id, name, origin, length } = item
        const content = `
            <td class="no-mobil">${id}</td>
            <td>${name}</td>
            <td>${origin}</td>
            <td>${length}</td>
            <td>
                <img class="delete-btn" src="img/delete.png">
            </td>
        `
        const row=document.createElement('tr')
        row.innerHTML=content
        tbody.appendChild(row)

        const button = row.querySelector('.delete-btn')
        button.addEventListener('click', () =>{
            deleteCat(item)
        })
    }
}

async function deleteCat(cat) {
    const url = 'http://localhost:3000/cats/' + cat.id 
    const response = await fetch(url, { method: 'DELETE'})
    const json = await response.json()
    console.log('törölve', json)
    deleteValues()
    getCats()
}