import util from "../Utilities/util.js";

class Security {
    constructor(Name, Price, Quantity, Sector, FNOAvailable) {
        this.Name = Name;
        this.Price = Number(Price);
        this.Quantity = Number(Quantity);
        this.Sector = Sector;
        this.FNOAvailable = Boolean(FNOAvailable);
        this.LivePrice = this.generateLivePrice();
    }

    generateLivePrice = () => {
        const direction = Math.random() > 0.5 ? 1 : -1;
        const movement = this.Price * (Math.random() * 0.06);
        return Number((this.Price + direction * movement).toFixed(2));
    };

    getLivePriceDisplay = () => {
        const increased = this.LivePrice >= this.Price;
        const arrow = increased ? "▲" : "▼";
        const className = increased ? "price-up" : "price-down";

        return `<span class="${className}">${arrow} ${util.formatCurrency(this.LivePrice)}</span>`;
    };
}

export default Security;
