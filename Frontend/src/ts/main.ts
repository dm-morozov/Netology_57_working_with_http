// main.ts

const form = document.getElementById("userForm") as HTMLFormElement;
const responseBlock = document.getElementById("response") as HTMLElement;

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const userIdInput = document.getElementById("userId") as HTMLInputElement | null;
    const userNameInput = document.getElementById("userName") as HTMLInputElement | null;

    const user = {
    id: userIdInput ? userIdInput.value : "",
    name: userNameInput ? userNameInput.value : "",
    };

    try {
    const res = await fetch("http://localhost:7000/users", {
        method: "POST",
        headers: {
        "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
    });

    const data = await res.json();
    responseBlock.textContent = JSON.stringify(data, null, 2);
    } catch (err) {
        if (err instanceof Error) {
            responseBlock.textContent = "Ошибка: " + err.message;
        } else {
            responseBlock.textContent = "Неизвестная ошибка";
        }
    }
});
