import Security from "../Entities/Security.js";
import mockStocks from "../Data/MockData.js";
import util from "../Utilities/util.js";

let holdings = [...mockStocks];
let availableBalance = 26000;

const recommendations = [
    new Security("Microsoft Corp.", 430, 8, "Technology", true),
    new Security("JPMorgan Chase & Co.", 202, 12, "Financial Services", true),
    new Security("UnitedHealth Group Inc.", 515, 5, "Healthcare", false)
];

const dom = {};

const cacheDom = () => {
    dom.holdingsTableBody = util.getById("holdingsTableBody");
    dom.availableBalance = util.getById("availableBalance");
    dom.recommendationsList = util.getById("recommendationsList");
    dom.securityDetails = util.getById("securityDetails");
    dom.securityForm = util.getById("securityForm");
    dom.formMessage = util.getById("formMessage");
};

const showMessage = (message, type = "success") => {
    dom.formMessage.textContent = message;
    dom.formMessage.className = `alert alert-${type}`;
};

const clearMessage = () => {
    dom.formMessage.textContent = "";
    dom.formMessage.className = "alert d-none";
};

const renderBalance = () => {
    dom.availableBalance.textContent = util.formatCurrency(availableBalance);
};

const renderHoldings = () => {
    const rows = holdings.map((security, index) => {
        const { Name, Price, Quantity, Sector, FNOAvailable } = security;

        return `
            <tr>
                <td class="fw-semibold">${Name}</td>
                <td>
                    <div>${util.formatCurrency(Price)}</div>
                    <small>${security.getLivePriceDisplay()}</small>
                </td>
                <td>${Quantity}</td>
                <td>${Sector}</td>
                <td>${FNOAvailable ? "Yes" : "No"}</td>
                <td class="trade-actions">
                    <button class="btn btn-sm btn-success me-1" data-action="buy" data-index="${index}">Buy</button>
                    <button class="btn btn-sm btn-outline-danger" data-action="sell" data-index="${index}">Sell</button>
                </td>
            </tr>
        `;
    }).join("");

    dom.holdingsTableBody.innerHTML = rows;
};

const renderRecommendations = () => {
    dom.recommendationsList.innerHTML = recommendations.map(({ Name }, index) => `
        <div class="list-group-item recommendation-item">
            <span class="fw-semibold">${Name}</span>
            <button class="btn btn-sm btn-outline-primary" data-recommendation-index="${index}">View</button>
        </div>
    `).join("");
};

const renderDetails = security => {
    const { Name, Price, Quantity, Sector, FNOAvailable, LivePrice } = security;

    dom.securityDetails.innerHTML = `
        <div class="details-grid">
            <div class="detail-tile">
                <span>Name</span>
                <strong>${Name}</strong>
            </div>
            <div class="detail-tile">
                <span>Price</span>
                <strong>${util.formatCurrency(Price)}</strong>
            </div>
            <div class="detail-tile">
                <span>Live Price</span>
                <strong>${LivePrice >= Price ? "▲" : "▼"} ${util.formatCurrency(LivePrice)}</strong>
            </div>
            <div class="detail-tile">
                <span>Quantity</span>
                <strong>${Quantity}</strong>
            </div>
            <div class="detail-tile">
                <span>Sector</span>
                <strong>${Sector}</strong>
            </div>
            <div class="detail-tile">
                <span>FNOAvailable</span>
                <strong>${FNOAvailable ? "Yes" : "No"}</strong>
            </div>
        </div>
    `;
};

const validateSecurity = security => {
    const requiredFields = [security.Name, security.Price, security.Quantity, security.Sector];
    const hasEmptyField = requiredFields.some(value => value === "" || Number(value) <= 0);
    const isDuplicate = holdings.some(({ Name }) => Name.toLowerCase() === security.Name.toLowerCase());

    if (hasEmptyField) {
        return "Empty fields are not allowed. Price and quantity must be greater than zero.";
    }

    if (isDuplicate) {
        return "Duplicate securities are not allowed.";
    }

    return "";
};

const saveSecurity = () => {
    clearMessage();

    const values = util.fetchFormValues(dom.securityForm);
    const security = new Security(
        values.Name,
        values.Price,
        values.Quantity,
        values.Sector,
        values.FNOAvailable
    );
    const validationError = validateSecurity(security);

    if (validationError) {
        showMessage(validationError, "danger");
        return;
    }

    holdings = [...holdings, security];
    renderHoldings();
    showMessage(`${security.Name} has been added to holdings.`);
    util.clearForm(dom.securityForm);
};

const handleTrade = (action, index) => {
    const security = holdings[index];
    const canBuy = availableBalance >= security.Price;
    const canSell = security.Quantity > 0;

    if (action === "buy" && !canBuy) {
        showMessage("Insufficient available balance for this purchase.", "warning");
        return;
    }

    if (action === "sell" && !canSell) {
        showMessage("No quantity available to sell.", "warning");
        return;
    }

    holdings = holdings.map((holding, holdingIndex) => {
        if (holdingIndex !== index) {
            return holding;
        }

        const quantityChange = action === "buy" ? 1 : -1;
        const updatedSecurity = new Security(
            holding.Name,
            holding.Price,
            holding.Quantity + quantityChange,
            holding.Sector,
            holding.FNOAvailable
        );

        return updatedSecurity;
    });

    availableBalance = action === "buy"
        ? availableBalance - security.Price
        : availableBalance + security.Price;

    renderHoldings();
    renderBalance();
    showMessage(`${action === "buy" ? "Bought" : "Sold"} 1 share of ${security.Name}.`);
};

const bindHoldingsTable = () => {
    util.bindEvent(dom.holdingsTableBody, "click", event => {
        const button = event.target.closest("button[data-action]");

        if (!button) {
            return;
        }

        const { action, index } = button.dataset;
        handleTrade(action, Number(index));
    });
};

const bindRecommendations = () => {
    util.bindEvent(dom.recommendationsList, "click", event => {
        const button = event.target.closest("button[data-recommendation-index]");

        if (!button) {
            return;
        }

        const security = recommendations.find((item, index) => index === Number(button.dataset.recommendationIndex));
        renderDetails(security);
        util.setFormValues(dom.securityForm, security);
        clearMessage();
    });
};

const bindFormButtons = () => {
    util.bindEvent(util.getById("saveSecurityBtn"), "click", saveSecurity);
    util.bindEvent(util.getById("resetSecurityBtn"), "click", clearMessage);
};

const loadDashboard = () => {
    cacheDom();
    renderHoldings();
    renderBalance();
    renderRecommendations();
    bindHoldingsTable();
    bindRecommendations();
    bindFormButtons();
};

export {
    bindFormButtons,
    handleTrade,
    loadDashboard,
    renderBalance,
    renderHoldings,
    renderRecommendations,
    saveSecurity,
    validateSecurity
};
