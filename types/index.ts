export interface LifeEvent {
    id: string;
    date: string; // YYYY-MM-DD
    title: string;
    score: number; // -10 to 10
}

export interface Point {
    x: number;
    y: number;
    score: number;
}
