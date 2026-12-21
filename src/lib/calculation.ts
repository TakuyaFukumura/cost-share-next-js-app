import {getIncomeAfterAssetFormation} from './income';

export type SharingMethod = 'equal_split' | 'income_ratio';

export interface CalculationInputs {
    husbandIncome: number;
    wifeIncome: number;
    totalBudget: number;
    sharingMethod: SharingMethod;
}

export interface CalculationSummary extends CalculationInputs {
    husbandAvailableIncome: number;
    wifeAvailableIncome: number;
    totalAvailableIncome: number;
    husbandRatio: number;
    wifeRatio: number;
    husbandContribution: number;
    wifeContribution: number;
    husbandRemaining: number;
    wifeRemaining: number;
    totalRemaining: number;
}

export const calculateHouseholdSummary = ({
    husbandIncome,
    wifeIncome,
    totalBudget,
    sharingMethod,
}: CalculationInputs): CalculationSummary => {
    const husbandAvailableIncome = getIncomeAfterAssetFormation(husbandIncome);
    const wifeAvailableIncome = getIncomeAfterAssetFormation(wifeIncome);
    const totalAvailableIncome = husbandAvailableIncome + wifeAvailableIncome;

    if (sharingMethod === 'income_ratio' && totalAvailableIncome <= 0) {
        return {
            husbandIncome,
            wifeIncome,
            totalBudget,
            sharingMethod,
            husbandAvailableIncome,
            wifeAvailableIncome,
            totalAvailableIncome,
            husbandRatio: 0,
            wifeRatio: 0,
            husbandContribution: 0,
            wifeContribution: 0,
            husbandRemaining: 0,
            wifeRemaining: 0,
            totalRemaining: 0,
        };
    }

    const husbandRatio = sharingMethod === 'equal_split'
        ? 0.5
        : husbandAvailableIncome / totalAvailableIncome;
    const wifeRatio = sharingMethod === 'equal_split'
        ? 0.5
        : wifeAvailableIncome / totalAvailableIncome;
    const husbandContribution = sharingMethod === 'equal_split'
        ? Math.ceil(totalBudget / 2)
        : Math.round(totalBudget * husbandRatio);
    const wifeContribution = totalBudget - husbandContribution;

    return {
        husbandIncome,
        wifeIncome,
        totalBudget,
        sharingMethod,
        husbandAvailableIncome,
        wifeAvailableIncome,
        totalAvailableIncome,
        husbandRatio,
        wifeRatio,
        husbandContribution,
        wifeContribution,
        husbandRemaining: husbandAvailableIncome - husbandContribution,
        wifeRemaining: wifeAvailableIncome - wifeContribution,
        totalRemaining: totalAvailableIncome - totalBudget,
    };
};
