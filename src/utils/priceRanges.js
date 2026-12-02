// Used until the admin adds their own ranges under Admin -> Attributes -> Price Ranges
export const DEFAULT_PRICE_RANGES = [
    { name: 'Under ₹10,000', min: 0, max: 10000 },
    { name: '₹10,000 - ₹20,000', min: 10000, max: 20000 },
    { name: '₹20,000 - ₹50,000', min: 20000, max: 50000 },
    { name: 'Above ₹50,000', min: 50000, max: undefined },
];

// A range is stored as "min-max"; an empty max means "and above"
export const parseRangeValue = (value = '') => {
    const [min, max] = String(value).split('-');
    return {
        min: Number(min) || 0,
        max: max ? Number(max) : undefined,
    };
};

export const getPriceRanges = (attributes) => {
    const saved = attributes?.priceRanges || [];
    if (saved.length === 0) return DEFAULT_PRICE_RANGES;

    return saved
        .map(item => ({ name: item.name, ...parseRangeValue(item.value) }))
        .sort((a, b) => a.min - b.min);
};
