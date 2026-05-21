import Security from "../Entities/Security.js";

const rawStocks = [
    {
        Name: "Apple Inc.",
        Price: 180,
        Quantity: 15,
        Sector: "Technology",
        FNOAvailable: true
    },
    {
        Name: "Amazon.com Inc.",
        Price: 145,
        Quantity: 10,
        Sector: "E-Commerce",
        FNOAvailable: true
    },
    {
        Name: "Netflix Inc.",
        Price: 620,
        Quantity: 6,
        Sector: "Entertainment",
        FNOAvailable: false
    },
    {
        Name: "Time Warner Inc.",
        Price: 98,
        Quantity: 18,
        Sector: "Media",
        FNOAvailable: false
    }
];

const stocks = [];

for (const stock of rawStocks) {
    const { Name, Price, Quantity, Sector, FNOAvailable } = stock;
    stocks.push(new Security(Name, Price, Quantity, Sector, FNOAvailable));
}

export { rawStocks };
export default stocks;
