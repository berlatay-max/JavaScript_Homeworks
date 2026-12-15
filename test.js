//
let houseAddress = {
    country: "Ukraine",
    city: "Odessa",
    street: "Kanatna 22",
    getFullHouseAddress: function () {
        console.log("My address is - country:", houseAddress.country,
            ", city:", houseAddress.city,
        ", street:", houseAddress.street);
    }
}
houseAddress.getFullHouseAddress();