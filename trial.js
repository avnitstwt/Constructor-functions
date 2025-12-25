let form = document.querySelector('form')
let userName = document.querySelector('#name')
let role = document.querySelector('#role')
let bio = document.querySelector('#bio')
let photo = document.querySelector('#photo')
let usersContainer = document.querySelector('.users')

const userManager = (function () {
    let users = []

    function init() {
        form.addEventListener('submit', submitForm)
    }

    function submitForm(e) {
        e.preventDefault()
        addUser()
    }

    function addUser() {
        users.push({
            userName: userName.value,
            role: role.value,
            bio: bio.value,
            photo: photo.value
        })

        form.reset()
        renderUi()
    }

    function renderUi() {
        usersContainer.innerHTML = ''

        users.forEach((user, index) => {
            const card = document.createElement('div')
            card.className =
                'bg-white rounded-xl shadow p-5 flex flex-col items-center cursor-pointer'

            card.addEventListener('click', () => removeUser(index))

            const img = document.createElement('img')
            img.src = user.photo
            img.className = 'w-24 h-24 rounded-full mb-3 object-cover'
            card.appendChild(img)

            const name = document.createElement('h3')
            name.textContent = user.userName
            card.appendChild(name)

            const roleEl = document.createElement('p')
            roleEl.textContent = user.role
            card.appendChild(roleEl)

            const desc = document.createElement('p')
            desc.textContent = user.bio
            card.appendChild(desc)

            usersContainer.appendChild(card)
        })
    }

    function removeUser(index) {
        users.splice(index, 1)
        renderUi()
    }

    return { init }
})()

userManager.init()
