export function calculateTotal(amounts: string): number {
    // Split the amounts string by commas, convert each to a number, and sum them up
    const amountArray = amounts
        .split(/[\n,]+/)
        .map(amt => amt.trim()) // Trim whitespace
        .filter(amt => amt !== "") // Remove empty strings
        .map(amt => parseFloat(amt)); // Convert to numbers

    // Sum all valid numbers (filter out NaN values)
    return amountArray
        .filter(num => !isNaN(num))
        .reduce((sum, num) => sum + num, 0);
}