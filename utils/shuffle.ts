export const shuffleArray = <T>(array: T[], limit: number) => {
    const newArr = [...array];

    for (let i = newArr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArr[i], newArr[j]] = [newArr[j], newArr[i]];
    }

    if (limit >= newArr.length) return newArr;

    // Return only limited items
    return newArr.slice(0, limit);
};