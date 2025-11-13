export type RootStackParamList = {
    Home: undefined;
    Quiz: undefined;
    Result: {
        score: number;
        total: number;
        questionTimes: number[];
    };
};