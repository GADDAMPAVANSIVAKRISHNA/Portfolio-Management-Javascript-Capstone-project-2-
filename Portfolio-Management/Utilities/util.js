const formatCurrency = value => `$${Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
})}`;

const htmlCollectionToArray = collection => [...collection];

const fetchFormValues = form => {
    const elements = htmlCollectionToArray(form.elements).filter(element => element.name);

    return elements.reduce((values, element) => ({
        ...values,
        [element.name]: element.type === "checkbox" ? element.checked : element.value.trim()
    }), {});
};

const bindEvent = (element, eventName, handler) => {
    if (element) {
        element.addEventListener(eventName, handler);
    }
};

const getById = id => document.getElementById(id);

const setFormValues = (form, security) => {
    const { Name, Price, Quantity, Sector, FNOAvailable } = security;

    form.elements.Name.value = Name;
    form.elements.Price.value = Price;
    form.elements.Quantity.value = Quantity;
    form.elements.Sector.value = Sector;
    form.elements.FNOAvailable.checked = FNOAvailable;
};

const clearForm = form => form.reset();

const util = {
    bindEvent,
    clearForm,
    fetchFormValues,
    formatCurrency,
    getById,
    htmlCollectionToArray,
    setFormValues
};

export {
    bindEvent,
    clearForm,
    fetchFormValues,
    formatCurrency,
    getById,
    htmlCollectionToArray,
    setFormValues
};

export default util;
