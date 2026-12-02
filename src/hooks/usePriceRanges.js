import { useGetAttributesQuery } from '../store/api/attributeApiSlice';
import { getPriceRanges } from '../utils/priceRanges';

export const usePriceRanges = () => {
    const { data } = useGetAttributesQuery();
    return getPriceRanges(data);
};
