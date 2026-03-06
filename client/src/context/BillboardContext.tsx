import React, { createContext, useState, useEffect } from 'react';
import { fetchCurrentBillboard, fetchPreviousBillboards } from '../api/billboards';

export const BillboardContext = createContext();

export const BillboardProvider = ({ children }) => {
    const [currentBillboard, setCurrentBillboard] = useState(null);
    const [previousBillboards, setPreviousBillboards] = useState([]);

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