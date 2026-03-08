import { utilService } from './util.service.js'
import { storageService } from './async-storage.service.js'



const DESSS_KEY = 'dressDB'
_createCars()

export const dressesServis = {
    query

}

function query(filterBy = {}) {
    return storageService.query(DESSS_KEY)
        .then(dresses => {
            if (filterBy.txt) {
                const regExp = new RegExp(filterBy.txt, 'i')
                dresses = dresses.filter(dress => regExp.test(dress.vendor))
            }

            if (filterBy.minSpeed) {
                dresses = dresses.filter(dress => dress.maxSpeed >= filterBy.minSpeed)
            }

            return dresses
        })
}


function _createCars() {
    let dresses = utilService.loadFromStorage(DESSS_KEY)


    if (!dresses || !dresses.length) {

        dresses = [{

            id: "101",
            title: "harry poter",
            description: "placerat nisi sodales suscipit tellus",
            thumbnail: "assets/img/harry.png",
            listPrice: {
                amount: 109,
                currencyCode: "EUR",
                isOnSale: false
            }

        },
        {

            id: "102",
            title: "keeper of the lost sitics",
            description: "placerat nisi sodales suscipit tellus",
            thumbnail: "assets/img/keeper.png",
            listPrice: {
                amount: 109,
                currencyCode: "EUR",
                isOnSale: false
            }

        },
        {

            id: "103",
            title: "hunger game",
            description: "placerat nisi sodales suscipit tellus",
            thumbnail: "assets/img/hunger game.png",
            listPrice: {
                amount: 109,
                currencyCode: "EUR",
                isOnSale: false
            }

        }

        ]
        // books= []
        // const vendors = ['audu', 'fiak', 'subali', 'mitsu']
        // for (let i = 0; i < 6; i++) {
        //     const vendor = vendors[utilService.getRandomIntInclusive(0, vendors.length - 1)]
        //     cars.push(_createCar(vendor, utilService.getRandomIntInclusive(80, 300)))
        // }
        utilService.saveToStorage(DESSS_KEY, dresses)
    }
}