import {getIncomeAfterAssetFormation} from './income';

export interface CalculationInputs {
    husbandIncome: number;
    wifeIncome: number;
    totalBudget: number;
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
}: CalculationInputs): CalculationSummary => {
    const husbandAvailableIncome = getIncomeAfterAssetFormation(husbandIncome);
    const wifeAvailableIncome = getIncomeAfterAssetFormation(wifeIncome);
    const totalAvailableIncome = husbandAvailableIncome + wifeAvailableIncome;

    if (totalAvailableIncome <= 0) {
        return {
            husbandIncome,
            wifeIncome,
            totalBudget,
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

    const husbandRatio = husbandAvailableIncome / totalAvailableIncome;
    const wifeRatio = wifeAvailableIncome / totalAvailableIncome;
    const husbandContribution = Math.round(totalBudget * husbandRatio);
    const wifeContribution = totalBudget - husbandContribution;

    return {
        husbandIncome,
        wifeIncome,
        totalBudget,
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
