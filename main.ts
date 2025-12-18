import { Post } from './types.js';

// 1. Отримуємо елементи з DOM і типізуємо їх
const titleInput = document.getElementById('title') as HTMLInputElement;
const bodyInput = document.getElementById('body') as HTMLTextAreaElement;
const addBtn = document.getElementById('add-btn') as HTMLButtonElement;
const clearBtn = document.getElementById('clear-btn') as HTMLButtonElement;
const postsContainer = document.getElementById('posts-container') as HTMLDivElement;
const counterElem = document.getElementById('counter') as HTMLDivElement;

// 2. Функція оновлення лічильника
function updateCounter(): void {
    const count = postsContainer.children.length;
    counterElem.textContent = `Усього постів: ${count}`;
}

// 3. Функція рендерингу одного поста
function renderPost(post: Post): HTMLElement {
    const article = document.createElement('article');
    article.className = 'post';

    const h3 = document.createElement('h3');
    h3.textContent = post.title;

    const p = document.createElement('p');
    p.textContent = post.body;

    const small = document.createElement('small');
    small.textContent = post.createdAt.toLocaleString();

    article.appendChild(h3);
    article.appendChild(p);
    article.appendChild(small);

    return article;
}

// 4. Функція очищення
function clearPosts(): void {
    postsContainer.innerHTML = '';
    updateCounter();
}

// 5. Обробник додавання поста
addBtn.addEventListener('click', (event: MouseEvent) => {
    event.preventDefault();

    // Валідація: перевіряємо, чи не порожні поля
    if (titleInput.value.trim() === '' || bodyInput.value.trim() === '') {
        alert('Будь ласка, заповніть всі поля!');
        return;
    }

    // Створюємо об'єкт згідно з інтерфейсом Post
    const newPost: Post = {
        id: Date.now(),
        title: titleInput.value,
        body: bodyInput.value,
        createdAt: new Date()
    };

    // Створюємо HTML-елемент і додаємо на сторінку
    const postElement = renderPost(newPost);
    postsContainer.prepend(postElement); // prepend додає на початок списку

    // Оновлюємо інтерфейс
    updateCounter();
    
    // Очищаємо поля вводу
    titleInput.value = '';
    bodyInput.value = '';
});

// 6. Обробник очищення
clearBtn.addEventListener('click', () => {
    if (confirm('Ви впевнені, що хочете видалити всі пости?')) {
        clearPosts();
    }
});