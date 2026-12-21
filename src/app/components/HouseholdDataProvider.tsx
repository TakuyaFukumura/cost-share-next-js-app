'use client';

import {
    createContext,
    useContext,
    useMemo,
    useState,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from 'react';
import type {BudgetCsvRow} from '@/lib/csv';
import {getBudgetItemKey, type PaymentSource} from '@/lib/cashFlow';

interface HouseholdDataContextValue {
    husbandIncome: number;
    setHusbandIncome: Dispatch<SetStateAction<number>>;
    wifeIncome: number;
    setWifeIncome: Dispatch<SetStateAction<number>>;
    budgetItems: BudgetCsvRow[];
    setBudgetItems: Dispatch<SetStateAction<BudgetCsvRow[]>>;
    paymentSources: Record<string, PaymentSource>;
    setPaymentSources: (sources: Record<string, PaymentSource>) => void;
}

interface HouseholdDataProviderProps {
    children: ReactNode;
    husbandIncomeDefault: number;
    wifeIncomeDefault: number;
    budgetItemsDefault: BudgetCsvRow[];
}

const HouseholdDataContext = createContext<HouseholdDataContextValue | undefined>(undefined);

const getDefaultPaymentSource = (item: BudgetCsvRow): PaymentSource => {
    if (item.item === '家賃') {
        return 'wife';
    }

    if (['光熱費', 'Wi-Fi', '水道代'].includes(item.item)) {
        return 'husband';
    }

    return 'shared';
};

export function HouseholdDataProvider({
    children,
    husbandIncomeDefault,
    wifeIncomeDefault,
    budgetItemsDefault,
}: Readonly<HouseholdDataProviderProps>) {
    const [husbandIncome, setHusbandIncome] = useState(husbandIncomeDefault);
    const [wifeIncome, setWifeIncome] = useState(wifeIncomeDefault);
    const [budgetItems, setBudgetItems] = useState(budgetItemsDefault);
    const [paymentSources, setPaymentSources] = useState<Record<string, PaymentSource>>(() =>
        Object.fromEntries(budgetItemsDefault.map((item) => [
            getBudgetItemKey(item),
            getDefaultPaymentSource(item),
        ])),
    );

    const value = useMemo(() => ({
        husbandIncome,
        setHusbandIncome,
        wifeIncome,
        setWifeIncome,
        budgetItems,
        setBudgetItems,
        paymentSources,
        setPaymentSources,
    }), [husbandIncome, wifeIncome, budgetItems, paymentSources]);

    return (
        <HouseholdDataContext.Provider value={value}>
            {children}
        </HouseholdDataContext.Provider>
    );
}

export function useHouseholdData() {
    const context = useContext(HouseholdDataContext);
    if (context === undefined) {
        throw new Error('useHouseholdData must be used within a HouseholdDataProvider');
    }
    return context;
}
