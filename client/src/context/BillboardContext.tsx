import React, { createContext, useState, useEffect } from 'react';
import { fetchCurrentBillboard, fetchPreviousBillboards } from '../api/billboards';

interface BillboardContextType {
    currentBillboard: any;
    previousBillboards: any[];
}

export const BillboardContext = createContext<BillboardContextType>({
    currentBillboard: null,
    previousBillboards: [],
});

export const BillboardProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [currentBillboard, setCurrentBillboard] = useState(null);
    const [previousBillboards, setPreviousBillboards] = useState<any[]>([]);

    useEffect(() => {
        const loadBillboards = async () => {
            const current = await fetchCurrentBillboard();
            const previous = await fetchPreviousBillboards();
            setCurrentBillboard(current);
            setPreviousBillboards(previous);
        };

        loadBillboards();
    }, []);

    return (
        <BillboardContext.Provider value={{ currentBillboard, previousBillboards }}>
            {children}
        </BillboardContext.Provider>
    );
};