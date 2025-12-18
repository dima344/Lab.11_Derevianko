// Оголошуємо інтерфейс, як вимагає завдання
export interface Post {
    id: number;
    title: string;
    body: string;
    createdAt: Date;
}