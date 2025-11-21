
document.getElementById("sendReserve").addEventListener("click", function(e) {
    e.preventDefault(); // Empêche l'envoi traditionnel du formulaire

    // Récupération des valeurs
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let date = document.getElementById("date").value;
    let service = document.getElementById("service").value;
    let message = document.getElementById("message").value;

    // Numéro WhatsApp
    let number = "221771258744"; // <-- Mets TON numéro ici

    // Formatage du message
    let text = 
        "📸 *Nouvelle réservation* %0A%0A" +
        "👤 *Nom :* " + encodeURIComponent(name) + "%0A" +
        "📧 *Email :* " + encodeURIComponent(email) + "%0A" +
        "📞 *Téléphone :* " + encodeURIComponent(phone) + "%0A" +
        "📅 *Date souhaitée :* " + encodeURIComponent(date) + "%0A" +
        "🎯 *Type de séance :* " + encodeURIComponent(service) + "%0A%0A" +
        "💬 *Message :* " + encodeURIComponent(message);

    // Lien WhatsApp
    let url = "https://wa.me/" + number + "?text=" + text;

    // Ouvre WhatsApp
    window.open(url, "_blank");
});
