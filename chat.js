async function sendMessage() {
    const input = document.getElementById("input");
    const chat = document.getElementById("chat");

    const userText = input.value;
    if (!userText) return;

    chat.innerHTML += `<div class="msg"><span class="user">Tú:</span> ${userText}</div>`;
    input.value = "";

    // Llamada a OpenAI API
    const response = await fetch("https://elnombredemiAPI", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": "Bearer TU_API_KEY_AQUI"
        },
        body: JSON.stringify({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: userText }]
        })
    });

    const data = await response.json();
    const botText = data.choices[0].message.content;

    chat.innerHTML += `<div class="msg"><span class="bot">Bot:</span> ${botText}</div>`;
    chat.scrollTop = chat.scrollHeight;
}
